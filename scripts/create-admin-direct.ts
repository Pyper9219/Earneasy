import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../lib/db/connect";
import { User } from "../lib/db/models/User";
import { ReferralCode } from "../lib/db/models/ReferralCode";

async function main() {
  const email = "amosmurimi217@gmail.com";
  const password = "#12345678";
  const name = "Admin User";

  await connectDB();

  let user = await User.findOne({ email });
  if (!user) {
    const hashed = await bcrypt.hash(password, 12);
    const code = `ADM${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    user = await User.create({
      name, email, password: hashed, role: "admin",
      hasPaid: true, isActivated: true, referralCode: code,
    });
    await ReferralCode.create({ code, userId: user._id });
    console.log(`✓ Created admin: ${email}`);
  } else {
    user.role = "admin";
    user.hasPaid = true;
    user.isActivated = true;
    user.password = await bcrypt.hash(password, 12);
    await user.save();
    console.log(`✓ Updated existing user to admin: ${email}`);
  }
  console.log(`Login: ${email} / ${password}`);
  await mongoose.disconnect();
}
main().catch(err => { console.error(err); process.exit(1); });
