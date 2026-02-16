import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Trophy, TrendingUp, DollarSign } from "lucide-react";

interface AdminStatsCardsProps {
  totalUsers: number;
  totalMatches: number;
  totalBets: number;
  totalVolume: number;
}

export function AdminStatsCards({
  totalUsers,
  totalMatches,
  totalBets,
  totalVolume,
}: AdminStatsCardsProps) {
  const stats = [
    {
      title: "Total Users",
      value: totalUsers.toLocaleString(),
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Total Matches",
      value: totalMatches.toLocaleString(),
      icon: Trophy,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Total Bets",
      value: totalBets.toLocaleString(),
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total Volume",
      value: `₦${(totalVolume / 100).toLocaleString()}`,
      icon: DollarSign,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.title}
          className="bg-zinc-900/50 border-zinc-800 hover:bg-zinc-900 transition-colors"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
