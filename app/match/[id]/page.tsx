import { db } from "@/lib/db";
import { matches, bets } from "@/lib/db/schema";
import { BettingForm } from "@/components/match/BettingForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { eq, sql } from "drizzle-orm";
import { ArrowLeft, Clock, Trophy, Users } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MatchPage(props: PageProps) {
  const params = await props.params;
  const { id } = params;

  // 1. Fetch Match
  const match = await db.query.matches.findFirst({
    where: eq(matches.id, id),
  });

  if (!match) {
    notFound();
  }

  // 2. Fetch Bets Totals
  const resultA = await db
    .select({ total: sql<number>`sum(${bets.amount})` })
    .from(bets)
    .where(
      sql`${bets.matchId} = ${id} AND ${bets.prediction} = ${match.teamA}`,
    );

  const resultB = await db
    .select({ total: sql<number>`sum(${bets.amount})` })
    .from(bets)
    .where(
      sql`${bets.matchId} = ${id} AND ${bets.prediction} = ${match.teamB}`,
    );

  const totalA = Number(resultA[0]?.total || 0);
  const totalB = Number(resultB[0]?.total || 0);
  const grandTotal = totalA + totalB;

  // Calculate Percentages (avoid division by zero)
  const percentA =
    grandTotal === 0 ? 50 : Math.round((totalA / grandTotal) * 100);
  const percentB = grandTotal === 0 ? 50 : 100 - percentA;

  const isLive = new Date() > match.startTime && match.status === "OPEN";

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      {/* Header / Nav */}
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-lg font-bold text-zinc-400">Match Details</h1>
      </div>

      {/* Match Stats Card */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 p-6 md:p-10 text-center">
        {/* Live Indicator */}
        {isLive && (
          <div className="absolute top-4 right-4 flex items-center gap-2 animate-pulse">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest">
              Live
            </span>
          </div>
        )}

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Team A */}
          <div className="flex-1 space-y-2">
            <div className="h-20 w-20 md:h-24 md:w-24 mx-auto rounded-full bg-linear-to-br from-green-500/20 to-transparent flex items-center justify-center border border-zinc-800">
              <span className="text-3xl font-black text-green-500">
                {match.teamA.charAt(0)}
              </span>
            </div>
            <h2 className="text-2xl font-black font-space-grotesk text-white leading-tight">
              {match.teamA}
            </h2>
            <Badge variant="secondary" className="bg-zinc-800 text-zinc-400">
              Home
            </Badge>
          </div>

          {/* VS Divider */}
          <div className="space-y-2">
            <span className="text-4xl font-black text-zinc-800 italic">VS</span>
            <div className="flex flex-col items-center text-xs text-zinc-500 font-mono">
              <Clock size={12} className="mb-1" />
              <span>
                {match.startTime.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              <span>{match.startTime.toLocaleDateString()}</span>
            </div>
          </div>

          {/* Team B */}
          <div className="flex-1 space-y-2">
            <div className="h-20 w-20 md:h-24 md:w-24 mx-auto rounded-full bg-linear-to-bl from-purple-500/20 to-transparent flex items-center justify-center border border-zinc-800">
              <span className="text-3xl font-black text-purple-500">
                {match.teamB.charAt(0)}
              </span>
            </div>
            <h2 className="text-2xl font-black font-space-grotesk text-white leading-tight">
              {match.teamB}
            </h2>
            <Badge variant="secondary" className="bg-zinc-800 text-zinc-400">
              Away
            </Badge>
          </div>
        </div>

        {/* The Pot Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-zinc-500">
            <span className="text-green-500">{percentA}% Pledged</span>
            <span className="text-zinc-300 flex items-center gap-1">
              <Trophy size={12} />
              Pot: ₦{(grandTotal / 100).toLocaleString()}
            </span>
            <span className="text-purple-500">{percentB}% Pledged</span>
          </div>
          <div className="h-4 w-full bg-zinc-800 rounded-full overflow-hidden flex relative">
            <div
              style={{ width: `${percentA}%` }}
              className="h-full bg-green-500 transition-all duration-1000"
            />
            <div
              style={{ width: `${percentB}%` }}
              className="h-full bg-purple-500 transition-all duration-1000"
            />

            {/* Center marker */}
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-black/20" />
          </div>
        </div>
      </div>

      {/* Betting Form */}
      <BettingForm
        matchId={match.id}
        teamA={match.teamA}
        teamB={match.teamB}
        isLive={isLive}
      />

      {/* Footer Info */}
      <div className="text-center text-zinc-600 text-xs py-10 space-y-2">
        <p className="flex items-center justify-center gap-2">
          <Users size={12} />
          {(grandTotal / 2000).toFixed(0)} Students betting on this match
        </p>
        <p>ODDS ARE DYNAMIC AND SET BY THE CROWD.</p>
      </div>
    </div>
  );
}
