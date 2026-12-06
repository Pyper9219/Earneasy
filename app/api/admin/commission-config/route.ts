import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { CommissionConfig } from "@/lib/db/models/CommissionConfig";
import { requireAdmin } from "@/lib/auth/middleware";
import { commissionConfigSchema } from "@/lib/utils/validators";
import { toErrorResponse, AppError } from "@/lib/utils/errors";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    await connectDB();
    const config = await CommissionConfig.findOne({ key: "default" }).lean();
    return NextResponse.json({
      config: config ?? { level1: 250, level2: 100, level3: 50, totalPrice: 450 },
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await requireAdmin(req);
    await connectDB();

    const body = await req.json();
    const parsed = commissionConfigSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? "Invalid input", 422);
    }

    const { level1, level2, level3, activationFee } = parsed.data;

    // Server-side validation: positive integers, sum <= activationFee, reasonable maximums
    const MAX_COMMISSION = 10000; // KES 10,000 max per level
    if (!Number.isInteger(level1) || level1 < 0 || level1 > MAX_COMMISSION) {
      throw new AppError(`Level 1 must be an integer between 0 and ${MAX_COMMISSION}`, 422);
    }
    if (!Number.isInteger(level2) || level2 < 0 || level2 > MAX_COMMISSION) {
      throw new AppError(`Level 2 must be an integer between 0 and ${MAX_COMMISSION}`, 422);
    }
    if (!Number.isInteger(level3) || level3 < 0 || level3 > MAX_COMMISSION) {
      throw new AppError(`Level 3 must be an integer between 0 and ${MAX_COMMISSION}`, 422);
    }
    if (!Number.isInteger(activationFee) || activationFee < 100 || activationFee > 10000) {
      throw new AppError("Activation fee must be an integer between 100 and 10000", 422);
    }

    const sum = level1 + level2 + level3;
    if (sum > activationFee) {
      throw new AppError(
        `Sum of level commissions (KES ${sum}) cannot exceed activation fee (KES ${activationFee})`,
        422
      );
    }

    const config = await CommissionConfig.findOneAndUpdate(
      { key: "default" },
      { $set: parsed.data, $setOnInsert: { key: "default" } },
      { upsert: true, new: true }
    );

    return NextResponse.json({ config });
  } catch (err) {
    return toErrorResponse(err);
  }
}