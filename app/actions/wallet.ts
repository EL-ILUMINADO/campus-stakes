"use server";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { db } from "@/lib/db";
import { wallets, users } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";

const amountSchema = z.object({
  amount: z.coerce.number().min(100, "Minimum amount is ₦100"),
});

interface WalletActionResult {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Deposit money into user wallet
 * SUSPENDED and BANNED users cannot deposit
 */
export async function deposit(amount: number): Promise<WalletActionResult> {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  if (!kindeUser || !kindeUser.id) {
    return { success: false, error: "You must be logged in" };
  }

  // Validate amount
  const validation = amountSchema.safeParse({ amount });
  if (!validation.success) {
    return {
      success: false,
      error:
        validation.error.flatten().fieldErrors.amount?.[0] || "Invalid amount",
    };
  }

  try {
    // Get user with status
    const user = await db.query.users.findFirst({
      where: eq(users.id, kindeUser.id),
    });

    if (!user) {
      return { success: false, error: "User not found" };
    }

    // Check user status
    if (user.status === "SUSPENDED") {
      return {
        success: false,
        error:
          "Your account is suspended. You cannot deposit funds. You may only withdraw existing balance.",
      };
    }

    if (user.status === "BANNED") {
      return {
        success: false,
        error:
          "Your account has been banned. You cannot deposit funds. Contact support for assistance.",
      };
    }

    const amountKobo = amount * 100;

    // Update wallet balance
    await db
      .update(wallets)
      .set({
        balance: sql`${wallets.balance} + ${amountKobo}`,
        updatedAt: new Date(),
      })
      .where(eq(wallets.userId, kindeUser.id));

    return {
      success: true,
      message: `Successfully deposited ₦${amount.toLocaleString()}`,
    };
  } catch (error) {
    console.error("Deposit error:", error);
    return {
      success: false,
      error: "Failed to process deposit. Please try again.",
    };
  }
}

/**
 * Withdraw money from user wallet
 * BANNED users cannot withdraw (SUSPENDED users can)
 */
export async function withdraw(amount: number): Promise<WalletActionResult> {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  if (!kindeUser || !kindeUser.id) {
    return { success: false, error: "You must be logged in" };
  }

  // Validate amount
  const validation = amountSchema.safeParse({ amount });
  if (!validation.success) {
    return {
      success: false,
      error:
        validation.error.flatten().fieldErrors.amount?.[0] || "Invalid amount",
    };
  }

  try {
    // Get user with status
    const user = await db.query.users.findFirst({
      where: eq(users.id, kindeUser.id),
      with: {
        wallet: true,
      },
    });

    if (!user) {
      return { success: false, error: "User not found" };
    }

    // Check user status - BANNED users cannot withdraw
    if (user.status === "BANNED") {
      return {
        success: false,
        error:
          "Your account has been banned. You cannot withdraw funds. Contact support for assistance.",
      };
    }

    // SUSPENDED users CAN withdraw
    if (!user.wallet) {
      return { success: false, error: "Wallet not found" };
    }

    const amountKobo = amount * 100;

    // Check balance
    if (user.wallet.balance < amountKobo) {
      return {
        success: false,
        error: "Insufficient balance",
      };
    }

    // Update wallet balance
    await db
      .update(wallets)
      .set({
        balance: sql`${wallets.balance} - ${amountKobo}`,
        updatedAt: new Date(),
      })
      .where(eq(wallets.userId, kindeUser.id));

    return {
      success: true,
      message: `Successfully withdrew ₦${amount.toLocaleString()}`,
    };
  } catch (error) {
    console.error("Withdrawal error:", error);
    return {
      success: false,
      error: "Failed to process withdrawal. Please try again.",
    };
  }
}
