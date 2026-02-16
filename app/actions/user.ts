"use server";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { db } from "@/lib/db";
import { users, bets, wallets } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { z } from "zod";

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

type UpdateProfileState = {
  message: string;
  success?: boolean;
};

export async function updateProfile(
  prevState: UpdateProfileState,
  formData: FormData,
): Promise<UpdateProfileState> {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) {
    return { message: "Unauthorized", success: false };
  }

  const rawData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
  };

  const validatedFields = profileSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.issues[0].message,
      success: false,
    };
  }

  const { firstName, lastName } = validatedFields.data;

  try {
    await db
      .update(users)
      .set({ firstName, lastName })
      .where(eq(users.id, user.id));

    revalidatePath("/dashboard");
    return { message: "Profile updated successfully", success: true };
  } catch (error) {
    console.error("Failed to update profile:", error);
    return { message: "Failed to update profile", success: false };
  }
}

type DeleteAccountState = {
  message: string;
  success?: boolean;
};

export async function deleteAccount(
  prevState: DeleteAccountState,
  formData: FormData,
): Promise<DeleteAccountState> {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) {
    return { message: "Unauthorized", success: false };
  }

  const confirmation = formData.get("confirmation");

  if (confirmation !== "delete") {
    return {
      message: "Typing verification failed. Please type 'delete'.",
      success: false,
    };
  }

  try {
    // Check for Open Bets
    const openBets = await db.query.bets.findFirst({
      where: and(eq(bets.userId, user.id), eq(bets.status, "PENDING")),
    });

    if (openBets) {
      return {
        message:
          "Cannot delete account with open bets. Please wait for matches to conclude.",
        success: false,
      };
    }

    // Check Wallet Balance
    const userWallet = await db.query.wallets.findFirst({
      where: eq(wallets.userId, user.id),
    });

    if (userWallet && userWallet.balance > 0) {
      return {
        message: `Please empty your wallet first. Current balance: ₦${(userWallet.balance / 100).toLocaleString()}`,
        success: false,
      };
    }

    // Delete Bets (History)
    await db.delete(bets).where(eq(bets.userId, user.id));

    // Delete Wallet
    await db.delete(wallets).where(eq(wallets.userId, user.id));

    // Delete User
    await db.delete(users).where(eq(users.id, user.id));
  } catch (error) {
    console.error("Failed to delete account:", error);
    return {
      message: "Failed to delete account. Please try again.",
      success: false,
    };
  }

  redirect("/");
}
