import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function Hero() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  const isAuthenticated = !!user;

  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 text-center space-y-6 px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 mb-4">
          <Trophy size={12} className="text-yellow-500" />
          <span>₦4.2M Payouts this week</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-space-grotesk font-black tracking-tight text-white leading-[0.9]">
          CAMPUS <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
            STAKES
          </span>
        </h1>

        <p className="text-zinc-400 text-lg max-w-[280px] md:max-w-xl mx-auto leading-relaxed">
          The #1 social betting platform for Nigerian universities. Real
          rivalries, real money.
        </p>

        <div className="flex flex-col gap-3 pt-4">
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-12 text-base"
              >
                View Dashboard
              </Button>
            </Link>
          ) : (
            <Link href="/api/auth/login">
              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-12 text-base"
              >
                Start Betting
              </Button>
            </Link>
          )}
          <p className="text-xs text-zinc-600">
            Instant withdrawals. 100% Secure.
          </p>
        </div>
      </div>
    </section>
  );
}
