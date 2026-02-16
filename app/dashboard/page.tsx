import { db } from "@/lib/db";
import { bets, users, matches } from "@/lib/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { AdminStatsCards } from "@/components/dashboard/AdminStatsCards";
import { getOrCreateUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getOrCreateUser();

  if (!user) {
    return null;
  }

  const balance = user.wallet ? user.wallet.balance : 0;
  const isAdmin = user.role === "ADMIN";

  const liveStakesResult = await db
    .select({
      total: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
    })
    .from(bets)
    .where(and(eq(bets.userId, user.id), eq(bets.status, "PENDING")));

  const liveStakes = liveStakesResult[0]?.total || 0;

  // Lost Stakes: Sum of bets where status = 'LOST'
  const lostStakesResult = await db
    .select({
      total: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
    })
    .from(bets)
    .where(and(eq(bets.userId, user.id), eq(bets.status, "LOST")));

  const lostStakes = lostStakesResult[0]?.total || 0;

  // Admin stats (only fetch if admin)
  let adminStats = null;
  if (isAdmin) {
    const [totalUsersResult] = await db
      .select({ count: sql<number>`count(*)`.mapWith(Number) })
      .from(users);

    const [totalMatchesResult] = await db
      .select({ count: sql<number>`count(*)`.mapWith(Number) })
      .from(matches);

    const [totalBetsResult] = await db
      .select({
        count: sql<number>`count(*)`.mapWith(Number),
        total: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
      })
      .from(bets);

    adminStats = {
      totalUsers: totalUsersResult?.count || 0,
      totalMatches: totalMatchesResult?.count || 0,
      totalBets: totalBetsResult?.count || 0,
      totalVolume: totalBetsResult?.total || 0,
    };
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white font-space-grotesk">
          Welcome back, {user.firstName || "Bettor"}
        </h2>
        <p className="text-zinc-400">
          Here&apos;s what&apos;s happening with your stakes today.
        </p>
      </div>

      <StatsCards
        balance={balance}
        liveStakes={liveStakes}
        lostStakes={lostStakes}
      />

      {/* Admin Stats Section */}
      {isAdmin && adminStats && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-zinc-800 to-transparent" />
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">
              Platform Statistics
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-zinc-800 to-transparent" />
          </div>
          <AdminStatsCards
            totalUsers={adminStats.totalUsers}
            totalMatches={adminStats.totalMatches}
            totalBets={adminStats.totalBets}
            totalVolume={adminStats.totalVolume}
          />
        </div>
      )}

      {/* Placeholder for Recent Activity */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
        <h3 className="text-lg font-medium text-zinc-400 mb-2">
          Recent Activity
        </h3>
        <p className="text-sm text-zinc-500">
          Your recent betting history will appear here.
        </p>
      </div>
    </div>
  );
}
