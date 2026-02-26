"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <main className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold">LuxeTickets</h1>
    </main>
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24 text-center bg-gray-900 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[30%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] bg-pink-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="z-10 relative flex flex-col items-center">
        <div className="mb-8">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 rounded-full border border-indigo-500/20">
            Premium Event Booking
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-6 drop-shadow-2xl">
          LuxeTickets
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
          Secure seats for the world's most exclusive events. <br />
          <span className="text-indigo-400 font-medium">Fast. Secure. Unforgettable.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md justify-center">
          <Link href="/dashboard" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold text-white transition-all shadow-lg block text-center min-w-[200px]">
            Browse Events
          </Link>

          <Link href="/login" className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-2xl font-bold text-gray-200 transition-all border border-white/10 block text-center min-w-[200px]">
            Sign In
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 text-gray-600 text-sm">
        © 2026 LuxeTickets Inc.
      </div>
    </main>
  );
}
