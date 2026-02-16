import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, Trophy } from "lucide-react";

interface LiveMatchBannerProps {
  id: string;
  teamA: string;
  teamB: string;
  startTime: Date;
  totalPot: number;
}

export function LiveMatchBanner({
  id,
  teamA,
  teamB,
  totalPot,
}: LiveMatchBannerProps) {
  return (
    <section className="px-4 mb-12">
      <div className="flex items-center gap-2 mb-4">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <h2 className="text-zinc-100 font-bold font-space-grotesk tracking-wide text-sm uppercase">
          Live Now
        </h2>
      </div>

      <Card className="max-w-3xl mx-auto bg-zinc-900 border-zinc-800 overflow-hidden relative group">
        <div className="absolute inset-0 bg-linear-to-br from-green-900/10 to-transparent pointer-events-none" />

        <CardContent className="p-6 relative z-10">
          <div className="flex justify-between items-center mb-6">
            <Badge
              variant="destructive"
              className="animate-pulse px-3 py-1 text-[10px] tracking-widest uppercase font-bold"
            >
              Live
            </Badge>
            <div className="flex items-center gap-1 text-green-400 text-xs font-mono">
              <Trophy size={12} />
              <span>Pot: ₦{((totalPot || 0) / 100).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="text-center flex-1">
              <h3 className="font-space-grotesk font-black text-xl md:text-2xl text-white leading-none mb-1">
                {teamA}
              </h3>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                Home
              </span>
            </div>

            <div className="flex flex-col items-center justify-center w-12 pt-2">
              <span className="text-zinc-700 font-black italic text-xl">
                VS
              </span>
            </div>

            <div className="text-center flex-1">
              <h3 className="font-space-grotesk font-black text-xl md:text-2xl text-white leading-none mb-1">
                {teamB}
              </h3>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                Away
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <Link href={`/match/${id}`} className="flex-1">
              <Button className="w-full bg-white text-zinc-950 hover:bg-zinc-200 font-bold">
                Bet Now <Flame size={16} className="ml-2 text-orange-500" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
