import { db } from "@/lib/db";
import { matches, bets } from "@/lib/db/schema";
import { Hero } from "@/components/landing/Hero";
import { LiveMatchBanner } from "@/components/landing/LiveMatchBanner";
import { MatchesCarousel } from "@/components/landing/MatchesCarousel";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { desc, gt, lt, and, eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function Home() {
  // "Live" as startTime < NOW and status = 'OPEN'
  const liveMatches = await db
    .select({
      id: matches.id,
      teamA: matches.teamA,
      teamB: matches.teamB,
      startTime: matches.startTime,
      status: matches.status,
      // Aggregation: Sum of bets for this match
      totalPot: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
    })
    .from(matches)
    .leftJoin(bets, eq(matches.id, bets.matchId))
    .where(
      and(
        lt(matches.startTime, new Date()), // Started before now
        eq(matches.status, "OPEN"), // Still Open
      ),
    )
    .groupBy(matches.id)
    .orderBy(desc(matches.startTime))
    .limit(1);

  // Fetch Upcoming Matches (Start time > NOW)
  const upcomingMatches = await db
    .select({
      id: matches.id,
      teamA: matches.teamA,
      teamB: matches.teamB,
      startTime: matches.startTime,
      status: matches.status,
      totalPot: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
    })
    .from(matches)
    .leftJoin(bets, eq(matches.id, bets.matchId))
    .where(and(gt(matches.startTime, new Date()), eq(matches.status, "OPEN")))
    .groupBy(matches.id)
    .orderBy(matches.startTime) // Closest first
    .limit(10);

  const featuredLiveMatch = liveMatches[0];

  return (
    <div className="min-h-screen bg-zinc-950 pb-20">
      <Hero />

      {/* Only show Live Banner if there is a live match */}
      {featuredLiveMatch && (
        <LiveMatchBanner
          id={featuredLiveMatch.id}
          teamA={featuredLiveMatch.teamA}
          teamB={featuredLiveMatch.teamB}
          startTime={featuredLiveMatch.startTime}
          totalPot={featuredLiveMatch.totalPot}
        />
      )}

      {/* Upcoming Matches Carousel */}
      <MatchesCarousel matches={upcomingMatches} />

      <HowItWorks />

      {/* Trust/Footer Stuffer */}
      <div className="text-center py-10 px-6">
        <p className="text-zinc-600 text-xs uppercase tracking-widest font-bold mb-4">
          Trusted by students from
        </p>
        <div className="flex flex-wrap justify-center gap-4 opacity-30 grayscale">
          {/* Simple text placeholders for unis */}
          <span className="font-space-grotesk font-black text-xl">UNILAG</span>
          <span className="font-space-grotesk font-black text-xl">OAU</span>
          <span className="font-space-grotesk font-black text-xl">CU</span>
          <span className="font-space-grotesk font-black text-xl">UI</span>
        </div>
      </div>
    </div>
  );
}
