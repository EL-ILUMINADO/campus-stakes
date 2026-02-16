import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Clock } from "lucide-react";

interface MatchProps {
  id: string;
  teamA: string;
  teamB: string;
  startTime: Date;
  status: string;
  totalPot?: number; // Optional for now
}

export function MatchCard({
  id,
  teamA,
  teamB,
  startTime,
  status,
  totalPot,
}: MatchProps) {
  return (
    <Link href={`/match/${id}`} className="h-full block">
      <Card className="h-full flex flex-col hover:border-green-500/50 transition-colors cursor-pointer bg-zinc-900 border-zinc-800 mb-4">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <Badge
            variant={status === "OPEN" ? "default" : "secondary"}
            className="bg-green-600 hover:bg-green-700"
          >
            {status}
          </Badge>
          <div className="flex items-center text-zinc-400 text-xs gap-1">
            <Clock size={12} />
            {new Date(startTime).toLocaleDateString()}
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex justify-between items-center mb-4">
            {/* Team A */}
            <div className="text-left">
              <h3 className="font-space-grotesk font-bold text-lg text-zinc-100">
                {teamA}
              </h3>
              <span className="text-xs text-zinc-500">Home</span>
            </div>

            <div className="text-zinc-600 font-bold text-sm">VS</div>

            {/* Team B */}
            <div className="text-right">
              <h3 className="font-space-grotesk font-bold text-lg text-zinc-100">
                {teamB}
              </h3>
              <span className="text-xs text-zinc-500">Away</span>
            </div>
          </div>

          {/* The "Pot" Visual - Simplified for Card */}
          <div className="w-full bg-zinc-950 rounded-lg p-2 flex items-center justify-between border border-zinc-800">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
              Total Pot
            </span>
            <span className="text-sm font-mono text-green-400 font-bold">
              ₦{((totalPot || 0) / 100).toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
