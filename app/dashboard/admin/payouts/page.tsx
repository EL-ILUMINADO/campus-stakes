import { getUnsettledMatches } from "@/app/actions/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Clock } from "lucide-react";
import { SettleMatchButton } from "@/components/dashboard/admin/SettleMatchButton";

export default async function PayoutsPage() {
  const unsettledMatches = await getUnsettledMatches();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Payouts & Settlement
        </h1>
        <p className="text-zinc-400 mt-2">
          Settle completed matches and distribute winnings to users
        </p>
      </div>

      {unsettledMatches.length === 0 ? (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="py-12">
            <div className="text-center">
              <Trophy className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-zinc-300 mb-2">
                No Pending Settlements
              </h3>
              <p className="text-zinc-500">
                All matches have been settled. Check back when matches are
                locked.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {unsettledMatches.map((match) => (
            <Card key={match.id} className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-orange-500" />
                      {match.teamA} vs {match.teamB}
                    </CardTitle>
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {new Date(match.startTime).toLocaleString()}
                      </span>
                      <Badge
                        variant="outline"
                        className="border-orange-500/20 text-orange-500"
                      >
                        {match.status}
                      </Badge>
                    </div>
                  </div>
                  <SettleMatchButton matchId={match.id} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-500 uppercase tracking-wide">
                      Team A
                    </p>
                    <p className="text-sm font-medium">{match.teamA}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-500 uppercase tracking-wide">
                      Team B
                    </p>
                    <p className="text-sm font-medium">{match.teamB}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-500 uppercase tracking-wide">
                      Platform Fee
                    </p>
                    <p className="text-sm font-medium">{match.platformFee}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
