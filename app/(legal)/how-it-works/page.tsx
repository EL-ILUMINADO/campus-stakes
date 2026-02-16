import { PayoutIllustration } from "@/components/legal/PayoutIllustration";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, RefreshCw } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works - The Pot",
  description: "Learn how our pari-mutuel betting system works",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          How It Works
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
          Understanding our pari-mutuel betting system
        </p>
      </div>

      {/* Overview */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-orange-500" />
            What is Pari-Mutuel Betting?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-zinc-300">
          <p>
            Unlike traditional bookmakers, we don&apos;t act as the
            &quot;House&quot; that risks its own money. Instead, all stakes for
            a match go into a single <strong>Pot</strong>. The winners simply
            share the money lost by the losers.
          </p>
          <p>
            This creates a fair, transparent system where your winnings depend
            on how much others bet, not on arbitrary odds set by a bookmaker.
          </p>
        </CardContent>
      </Card>

      {/* The Formula */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">The Winning Formula</h2>

        <Card className="bg-linear-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-2xl md:text-3xl font-mono font-bold">
                Your Payout = (Your Stake / Total Winning Stakes) × Net Pot
              </div>
              <p className="text-sm text-zinc-400">
                Net Pot = Total Pot × (1 - Platform Fee)
              </p>
            </div>
          </CardContent>
        </Card>

        <PayoutIllustration />
      </div>

      {/* Example Scenario */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">Example Scenario</h2>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle>Computer Science vs. Microbiology</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-zinc-800 rounded-lg">
                <p className="text-sm text-zinc-500 uppercase">Total Pot</p>
                <p className="text-2xl font-bold text-orange-500">₦100,000</p>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-sm text-zinc-500 uppercase">CS (Winners)</p>
                <p className="text-2xl font-bold text-green-500">₦40,000</p>
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-sm text-zinc-500 uppercase">
                  Micro (Losers)
                </p>
                <p className="text-2xl font-bold text-red-500">₦60,000</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-sm text-zinc-400 mb-2">
                  If you staked <strong>₦1,000</strong> on Computer Science:
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    1. Platform Fee (5%): ₦100,000 × 0.05 ={" "}
                    <strong className="text-orange-500">₦5,000</strong>
                  </p>
                  <p>
                    2. Net Pot: ₦100,000 - ₦5,000 = <strong>₦95,000</strong>
                  </p>
                  <p>
                    3. Your Share: ₦1,000 / ₦40,000 = <strong>2.5%</strong>
                  </p>
                  <p>
                    4. Your Payout: 2.5% × ₦95,000 ={" "}
                    <strong className="text-green-500">₦2,375</strong>
                  </p>
                </div>
                <p className="mt-4 text-green-400 font-bold">
                  Profit: ₦1,375 (137.5% return!)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Refund Edge Case */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">The Refund Edge Case</h2>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-blue-500" />
              What if Everyone Bets on the Winner?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-zinc-300">
            <p>
              If everyone bets on the winning team and{" "}
              <strong>nobody bets on the losing team</strong>, there&apos;s no
              &quot;losing money&quot; to distribute as profit.
            </p>

            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <p className="font-medium mb-2">In this scenario:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>
                  Everyone receives exactly what they put in (full refund)
                </li>
                <li>
                  Platform fee is <strong>waived</strong> to ensure 100% refund
                </li>
                <li>
                  We never pay out of pocket - you just get your stake back
                </li>
              </ul>
            </div>

            <p className="text-sm text-zinc-500">
              This is extremely rare but demonstrates the fairness of the
              pari-mutuel system.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* How to Get Started */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">How to Get Started</h2>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-orange-500">1</span>
              </div>
              <CardTitle>Create Account</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-400">
              Sign up with your email and verify your account to get started.
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-orange-500">2</span>
              </div>
              <CardTitle>Fund Wallet</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-400">
              Deposit funds into your wallet to start placing bets on matches.
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-orange-500">3</span>
              </div>
              <CardTitle>Place Bets</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-400">
              Choose your team, stake your amount, and watch the pot grow!
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
