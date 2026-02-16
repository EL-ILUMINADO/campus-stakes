"use server";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users, matches, bets, wallets } from "@/lib/db/schema";
import { eq, or, ilike, desc, sql, and } from "drizzle-orm";
import { processMatchSettlement } from "@/lib/payout";

// Helper to verify admin access
async function verifyAdmin() {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  if (!kindeUser || !kindeUser.id) {
    redirect("/");
  }

  const user = await db.query.users.findFirst({
    where: eq(users.id, kindeUser.id),
  });

  if (!user || user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return user;
}

interface UserWithDetails {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: string;
  status: string;
  createdAt: Date;
  walletBalance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  totalBets: number;
  totalStaked: number;
  totalWon: number;
  totalLost: number;
}

interface PaginatedUsersWithDetailsResult {
  users: UserWithDetails[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Get paginated list of users with complete details
 */
export async function getUsersWithDetails(
  page: number = 1,
  limit: number = 20,
  search?: string,
): Promise<PaginatedUsersWithDetailsResult> {
  await verifyAdmin();

  const offset = (page - 1) * limit;

  // Build where clause
  const whereClause = search
    ? or(
        ilike(users.email, `%${search}%`),
        ilike(users.firstName, `%${search}%`),
        ilike(users.lastName, `%${search}%`),
      )
    : undefined;

  // Get total count
  const [countResult] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(users)
    .where(whereClause);

  const total = countResult?.count || 0;

  // Get users with wallet and betting stats
  const usersList = await db
    .select({
      id: users.id,
      email: users.email,
      firstName: users.firstName,
      lastName: users.lastName,
      role: users.role,
      status: users.status,
      createdAt: users.createdAt,
      walletBalance: wallets.balance,
    })
    .from(users)
    .leftJoin(wallets, eq(users.id, wallets.userId))
    .where(whereClause)
    .orderBy(desc(users.createdAt))
    .limit(limit)
    .offset(offset);

  // For each user, get betting stats
  const usersWithDetails: UserWithDetails[] = await Promise.all(
    usersList.map(async (user) => {
      // Total bets count
      const [totalBetsResult] = await db
        .select({ count: sql<number>`count(*)`.mapWith(Number) })
        .from(bets)
        .where(eq(bets.userId, user.id));

      // Total staked
      const [totalStakedResult] = await db
        .select({
          total: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
        })
        .from(bets)
        .where(eq(bets.userId, user.id));

      // Total won (sum of won bets)
      const [totalWonResult] = await db
        .select({
          total: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
        })
        .from(bets)
        .where(and(eq(bets.userId, user.id), eq(bets.status, "WON")));

      // Total lost (sum of lost bets)
      const [totalLostResult] = await db
        .select({
          total: sql<number>`COALESCE(SUM(${bets.amount}), 0)`.mapWith(Number),
        })
        .from(bets)
        .where(and(eq(bets.userId, user.id), eq(bets.status, "LOST")));

      return {
        ...user,
        walletBalance: user.walletBalance || 0,
        totalDeposits: 0, // TODO: Implement when transaction history is added
        totalWithdrawals: 0, // TODO: Implement when transaction history is added
        totalBets: totalBetsResult?.count || 0,
        totalStaked: totalStakedResult?.total || 0,
        totalWon: totalWonResult?.total || 0,
        totalLost: totalLostResult?.total || 0,
      };
    }),
  );

  return {
    users: usersWithDetails,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

interface ActionResult {
  success: boolean;
  error?: string;
}

/**
 * Suspend a user account
 */
export async function suspendUser(
  userId: string,
  confirmation: string,
): Promise<ActionResult> {
  await verifyAdmin();

  if (confirmation !== "SUSPEND") {
    return {
      success: false,
      error: "Invalid confirmation. Please type SUSPEND to confirm.",
    };
  }

  try {
    await db
      .update(users)
      .set({ status: "SUSPENDED" })
      .where(eq(users.id, userId));

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to suspend user",
    };
  }
}

/**
 * Ban a user account
 */
export async function banUser(
  userId: string,
  confirmation: string,
): Promise<ActionResult> {
  await verifyAdmin();

  if (confirmation !== "BAN") {
    return {
      success: false,
      error: "Invalid confirmation. Please type BAN to confirm.",
    };
  }

  try {
    await db
      .update(users)
      .set({ status: "BANNED" })
      .where(eq(users.id, userId));

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to ban user",
    };
  }
}

/**
 * Reactivate a suspended or banned user
 */
export async function reactivateUser(userId: string): Promise<ActionResult> {
  await verifyAdmin();

  try {
    await db
      .update(users)
      .set({ status: "ACTIVE" })
      .where(eq(users.id, userId));

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to reactivate user",
    };
  }
}

interface SettlementActionResult extends ActionResult {
  result?: {
    totalPot: number;
    winnersCount: number;
    losersCount: number;
    platformFeeAmount: number;
  };
}

/**
 * Settle a match and distribute payouts
 */
export async function settleMatch(
  matchId: string,
  winner: "TEAM_A" | "TEAM_B",
): Promise<SettlementActionResult> {
  await verifyAdmin();

  const result = await processMatchSettlement(matchId, winner);

  if (!result.success) {
    return {
      success: false,
      error: result.error || "Failed to settle match",
    };
  }

  return {
    success: true,
    result: {
      totalPot: result.totalPot,
      winnersCount: result.winnersCount,
      losersCount: result.losersCount,
      platformFeeAmount: result.platformFeeAmount,
    },
  };
}

/**
 * Get unsettled matches for admin payout page
 */
export async function getUnsettledMatches() {
  await verifyAdmin();

  const unsettledMatches = await db.query.matches.findMany({
    where: eq(matches.status, "LOCKED"),
    orderBy: [desc(matches.startTime)],
  });

  return unsettledMatches;
}

/**
 * Get all matches with filtering, pagination, and search
 */
export async function getAllMatches(
  filter: "all" | "live" | "past" | "upcoming" = "all",
  page: number = 1,
  limit: number = 20,
  search?: string,
) {
  await verifyAdmin();

  const offset = (page - 1) * limit;

  let whereClause;

  switch (filter) {
    case "live":
      whereClause = eq(matches.status, "LOCKED");
      break;
    case "past":
      whereClause = eq(matches.status, "ENDED");
      break;
    case "upcoming":
      whereClause = eq(matches.status, "OPEN");
      break;
    default:
      whereClause = undefined;
  }

  // Add search to where clause if provided
  if (search && whereClause) {
    whereClause = and(
      whereClause,
      or(
        ilike(matches.teamA, `%${search}%`),
        ilike(matches.teamB, `%${search}%`),
      ),
    );
  } else if (search) {
    whereClause = or(
      ilike(matches.teamA, `%${search}%`),
      ilike(matches.teamB, `%${search}%`),
    );
  }

  // Get total count
  const [countResult] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(matches)
    .where(whereClause);

  const total = countResult?.count || 0;

  // Get paginated matches
  const allMatches = await db.query.matches.findMany({
    where: whereClause,
    orderBy: [desc(matches.startTime)],
    limit,
    offset,
  });

  return {
    matches: allMatches,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
