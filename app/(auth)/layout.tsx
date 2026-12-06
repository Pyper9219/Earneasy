import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050b1a] px-4 py-8">
      <div className="w-full max-w-md sm:max-w-md md:max-w-lg lg:max-w-xl">
        <Link
          href="/"
          className="block text-center text-xl sm:text-2xl font-bold text-emerald-400 mb-6 sm:mb-8"
        >
          EarnEasy
        </Link>
        <main id="main-content" className="glass rounded-2xl border p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}