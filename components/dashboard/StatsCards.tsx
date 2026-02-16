import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, Flame, TrendingDown } from "lucide-react";

interface StatsCardsProps {
  balance: number;
  liveStakes: number;
  lostStakes: number;
}

export function StatsCards({
  balance,
  liveStakes,
  lostStakes,
}: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Wallet Balance */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-zinc-400">
            Wallet Balance
          </CardTitle>
          <Wallet className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white font-space-grotesk">
            ₦{(balance / 100).toLocaleString()}
          </div>
          <p className="text-xs text-zinc-500 mt-1">Available to bet</p>
        </CardContent>
      </Card>

      {/* Live Stakes */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-zinc-400">
            Live Stakes
          </CardTitle>
          <Flame className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white font-space-grotesk">
            ₦{(liveStakes / 100).toLocaleString()}
          </div>
          <p className="text-xs text-zinc-500 mt-1">Currently in play</p>
        </CardContent>
      </Card>

      {/* Lost Stakes */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-zinc-400">
            Total Lost
          </CardTitle>
          <TrendingDown className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white font-space-grotesk">
            ₦{(lostStakes / 100).toLocaleString()}
          </div>
          <p className="text-xs text-zinc-500 mt-1">Better luck next time</p>
        </CardContent>
      </Card>
    </div>
  );
}
