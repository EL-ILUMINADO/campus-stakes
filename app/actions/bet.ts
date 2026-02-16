"use server";

import { db } from "@/lib/db";
import { bets, matches, users, wallets } from "@/lib/db/schema";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { z } from "zod";

const betSchema = z.object({
  matchId: z.string(),
  team: z.string(),
  amount: z.coerce.number().min(500, "Minimum bet is ₦500"),
});

export type BetState = {
  message?: string;
  error?: string;
  success?: boolean;
};

export async function placeBet(
  prevState: BetState,
  formData: FormData,
): Promise<BetState> {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user || !user.id) {
    return { error: "You must be logged in to place a bet." };
  }

  // Parse input
  const validatedFields = betSchema.safeParse({
    matchId: formData.get("matchId"),
    team: formData.get("team"),
    amount: formData.get("amount"),
  });

  if (!validatedFields.success) {
    return {
      error:
        validatedFields.error.flatten().fieldErrors.amount?.[0] ||
        "Invalid input.",
    };
  }

  const { matchId, team, amount } = validatedFields.data;
  const amountKobo = amount * 100;

  try {
    // 1. Ensure User Exists in DB (Sync Kinde to local DB)
    const [dbUser] = await db
      .insert(users)
      .values({
        id: user.id,
        email: user.email!,
        firstName: user.given_name || "",
        lastName: user.family_name || "",
      })
      .onConflictDoUpdate({
        target: users.id,
        set: { email: user.email! }, // Update email if changed
      })
      .returning();

    // Check user status
    if (dbUser.status === "SUSPENDED") {
      return {
        error:
          "Your account is suspended. You cannot place bets. Contact support for assistance.",
      };
    }

    if (dbUser.status === "BANNED") {
      return {
        error:
          "Your account has been banned. You cannot place bets. Contact support for assistance.",
      };
    }

    // 2. Ensure Wallet Exists (Welcome Bonus Logic)
    let userWallet = await db.query.wallets.findFirst({
      where: eq(wallets.userId, user.id),
    });

    if (!userWallet) {
      // Create new wallet with ₦5,000 Bonus (5000 * 100 kobo)
      const bonusAmount = 5000 * 100;
      const [newWallet] = await db
        .insert(wallets)
        .values({
          userId: user.id,
          balance: bonusAmount,
        })
        .returning();
      userWallet = newWallet;
    }

    // 3. Check Balance
    if (userWallet.balance < amountKobo) {
      return { error: "Insufficient balance. Top up your wallet." };
    }

    // 4. Check Match Status
    const match = await db.query.matches.findFirst({
      where: eq(matches.id, matchId),
    });

    if (!match || match.status !== "OPEN") {
      return { error: "This match is closed for betting." };
    }

    if (new Date() > match.startTime) {
      // Optional: Lock betting if match started?
      // For now, allowed if status is OPEN.
    }

    // 5. Transaction: Deduct Balance & Create Bet
    // Drizzle transaction
    await db.transaction(async (tx) => {
      // Deduct from wallet
      await tx
        .update(wallets)
        .set({
          balance: sql`${wallets.balance} - ${amountKobo}`,
          updatedAt: new Date(),
        })
        .where(eq(wallets.userId, user.id));

      // Create Bet
      await tx.insert(bets).values({
        userId: user.id,
        matchId: matchId,
        amount: amountKobo,
        prediction: team,
        status: "PENDING",
      });
    });

    revalidatePath(`/match/${matchId}`);
    return { success: true, message: `Bet placed on ${team}!` };
  } catch (error) {
    console.error("Bet error:", error);
    return { error: "Something went wrong. Try again." };
  }
}
