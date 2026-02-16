import { db } from "@/lib/db";
import { matches, bets, wallets } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";

/**
 * PARI-MUTUEL BETTING SYSTEM
 *
 * Standard Winning Logic:
 * - All stakes go into a single pot
 * - Winners share the money lost by losers
 * - Formula: (userStake / totalWinningStakes) * (totalPot * (1 - platformFee))
 *
 * Refund Edge Case ("No Losers"):
 * - If everyone bets on the winning team (no losing stakes)
 * - Everyone receives exactly what they put in (full refund)
 * - Platform fee is waived in this scenario
 */

interface SettlementResult {
  success: boolean;
  totalPot: number;
  totalWinningStakes: number;
  totalLosingStakes: number;
  winnersCount: number;
  losersCount: number;
  platformFeeAmount: number;
  error?: string;
}

/**
 * Calculate individual payout for a winning bet
 */
export function calculatePayout(
  userStake: number,
  totalWinningStakes: number,
  totalPot: number,
  platformFeePercentage: number,
): number {
  // Edge case: No losing bets (everyone bet on winner)
  if (totalWinningStakes === totalPot) {
    // Full refund, no platform fee
    return userStake;
  }

  // Standard pari-mutuel calculation
  const platformFeeAmount = totalPot * (platformFeePercentage / 100);
  const netPot = totalPot - platformFeeAmount;
  const userShare = userStake / totalWinningStakes;
  const payout = Math.floor(userShare * netPot);

  return payout;
}

/**
 * Process match settlement and distribute payouts
 */
export async function processMatchSettlement(
  matchId: string,
  winningTeam: "TEAM_A" | "TEAM_B",
): Promise<SettlementResult> {
  try {
    // 1. Get match details
    const match = await db.query.matches.findFirst({
      where: eq(matches.id, matchId),
    });

    if (!match) {
      return {
        success: false,
        totalPot: 0,
        totalWinningStakes: 0,
        totalLosingStakes: 0,
        winnersCount: 0,
        losersCount: 0,
        platformFeeAmount: 0,
        error: "Match not found",
      };
    }

    if (match.status === "ENDED") {
      return {
        success: false,
        totalPot: 0,
        totalWinningStakes: 0,
        totalLosingStakes: 0,
        winnersCount: 0,
        losersCount: 0,
        platformFeeAmount: 0,
        error: "Match already settled",
      };
    }

    // 2. Get all bets for this match
    const allBets = await db.query.bets.findMany({
      where: eq(bets.matchId, matchId),
    });

    if (allBets.length === 0) {
      return {
        success: false,
        totalPot: 0,
        totalWinningStakes: 0,
        totalLosingStakes: 0,
        winnersCount: 0,
        losersCount: 0,
        platformFeeAmount: 0,
        error: "No bets placed on this match",
      };
    }

    // 3. Calculate pot totals
    const totalPot = allBets.reduce((sum, bet) => sum + bet.amount, 0);
    const winningBets = allBets.filter((bet) => bet.prediction === winningTeam);
    const losingBets = allBets.filter((bet) => bet.prediction !== winningTeam);

    const totalWinningStakes = winningBets.reduce(
      (sum, bet) => sum + bet.amount,
      0,
    );
    const totalLosingStakes = losingBets.reduce(
      (sum, bet) => sum + bet.amount,
      0,
    );

    const platformFeePercentage = match.platformFee;
    const platformFeeAmount =
      totalLosingStakes === 0 ? 0 : totalPot * (platformFeePercentage / 100);

    // 4. Process in transaction
    await db.transaction(async (tx) => {
      // Update match status
      await tx
        .update(matches)
        .set({
          status: "ENDED",
          winner: winningTeam,
          settledAt: new Date(),
        })
        .where(eq(matches.id, matchId));

      // Process winning bets
      for (const bet of winningBets) {
        const payout = calculatePayout(
          bet.amount,
          totalWinningStakes,
          totalPot,
          platformFeePercentage,
        );

        // Update bet status
        await tx.update(bets).set({ status: "WON" }).where(eq(bets.id, bet.id));

        // Credit user wallet
        await tx
          .update(wallets)
          .set({
            balance: sql`${wallets.balance} + ${payout}`,
            updatedAt: new Date(),
          })
          .where(eq(wallets.userId, bet.userId));
      }

      // Process losing bets
      for (const bet of losingBets) {
        await tx
          .update(bets)
          .set({ status: "LOST" })
          .where(eq(bets.id, bet.id));
      }
    });

    return {
      success: true,
      totalPot,
      totalWinningStakes,
      totalLosingStakes,
      winnersCount: winningBets.length,
      losersCount: losingBets.length,
      platformFeeAmount,
    };
  } catch (error) {
    console.error("Settlement error:", error);
    return {
      success: false,
      totalPot: 0,
      totalWinningStakes: 0,
      totalLosingStakes: 0,
      winnersCount: 0,
      losersCount: 0,
      platformFeeAmount: 0,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
