import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import mongoose from "mongoose";
import { connectDB } from "../lib/db/connect";
import { User } from "../lib/db/models/User";
import bcrypt from "bcryptjs";

async function main() {
  await connectDB();
  const newPassword = "#12345678Admin"; // 14 chars
  const hashed = await bcrypt.hash(newPassword, 12);
  await User.updateOne(
    { email: 'amosmurimi217@gmail.com' },
    { $set: { password: hashed } }
  );
  console.log(`Password updated to: ${newPassword}`);
  await mongoose.disconnect();
}
main().catch(err => { console.error(err); process.exit(1); });
