"use client";

import Link from "next/link";
import { Flame, Wallet, LogOut, Loader2 } from "lucide-react";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useState } from "react";

interface NavbarProps {
  balance: number;
}

export function Navbar({ balance }: NavbarProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogoutClick = () => {
    setIsLoggingOut(true);
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-green-500 rounded-md p-1">
            <Flame className="text-zinc-950 size-5 fill-zinc-950" />
          </div>
          <span className="font-space-grotesk font-bold text-lg text-white tracking-tight">
            CAMPUS<span className="text-green-500">STAKES</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2">
            <Wallet className="w-4 h-4 text-green-500" />
            <span className="font-mono text-sm text-white font-medium">
              ₦
              {(balance / 100).toLocaleString("en-NG", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          <LogoutLink
            onClick={handleLogoutClick}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
          >
            {isLoggingOut ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm font-medium">Logging out...</span>
              </>
            ) : (
              <>
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Log out</span>
              </>
            )}
          </LogoutLink>
        </div>
      </div>
    </nav>
  );
}
