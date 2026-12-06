import { connectDB } from '@/lib/db/connect';
import { User } from '@/lib/db/models/User';
import { CommissionLedger } from '@/lib/db/models/CommissionLedger';
import { Wallet } from '@/lib/db/models/Wallet';
import { CommissionConfig, ICommissionConfig } from '@/lib/db/models/CommissionConfig';
import { resolveUpline, UplineEntry } from '@/lib/referral/resolveUpline';
import { sendCommissionEarnedEmail } from '@/lib/email/templates';

export async function distributeCommission(
  referredUserId: string,
  amount: number,
  type: "referral" | "survey" | "activation"
) {
  await connectDB();
  
  // Get commission configuration
  const config = await CommissionConfig.findOne({ key: "default" }).lean<ICommissionConfig | null>();
  const level1Amount = config?.level1 ?? 250;
  const level2Amount = config?.level2 ?? 100;
  const level3Amount = config?.level3 ?? 50;
  
  const referredUser = await User.findById(referredUserId);
  const distributed: Array<{ userId: string; amount: number; level: number }> = [];
  
  // Resolve up to 3 levels of upline
  const uplines = await resolveUpline(referredUserId);
  if (uplines.length === 0) return { distributed };

  const commissionAmounts: Record<number, number> = {
    1: level1Amount,
    2: level2Amount,
    3: level3Amount,
  };

  for (const upline of uplines) {
    const level = upline.level;
    const commissionAmount = commissionAmounts[level];
    
    if (!commissionAmount || commissionAmount <= 0) continue;

    const uplineUser = await User.findById(upline.userId);
    if (!uplineUser) continue;

    // Update user's wallet balance
    uplineUser.walletBalance = (uplineUser.walletBalance || 0) + commissionAmount;
    await uplineUser.save();

    // Create commission ledger entry
    await CommissionLedger.create({
      userId: upline.userId,
      referredUserId,
      amount: commissionAmount,
      level,
      type,
      status: 'completed'
    });

    // Update wallet
    let wallet = await Wallet.findOne({ userId: upline.userId });
    if (wallet) {
      wallet.balance += commissionAmount;
      wallet.totalEarned += commissionAmount;
      await wallet.save();
    }

    distributed.push({
      userId: String(upline.userId),
      amount: commissionAmount,
      level,
    });

    // Send notification email
    if (uplineUser.email) {
      await sendCommissionEarnedEmail({
        to: uplineUser.email,
        name: uplineUser.name,
        amount: commissionAmount,
        level,
        newBalance: wallet ? wallet.balance : uplineUser.walletBalance,
        referralLabel: referredUser?.name || "Referral",
      }).catch((err) =>
        console.error("commission email failed:", (err as Error).message)
      );
    }
  }

  return { distributed };
}
