import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import mongoose from "mongoose";
import { connectDB } from "../lib/db/connect";
import { User } from "../lib/db/models/User";
import bcrypt from "bcryptjs";

async function main() {
  await connectDB();
  const user = await User.findOne({ email: 'amosmurimi217@gmail.com' });
  console.log('User found:', !!user);
  if (user) {
    console.log('Email:', user.email);
    console.log('Role:', user.role);
    console.log('hasPaid:', user.hasPaid);
    console.log('isActivated:', user.isActivated);
    console.log('Password hash:', user.password);
    const valid = await bcrypt.compare('#12345678', user.password);
    console.log('Password valid:', valid);
  }
  await mongoose.disconnect();
}
main().catch(err => { console.error(err); process.exit(1); });
