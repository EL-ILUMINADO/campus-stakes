import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { db } from "@/lib/db";
import { users, wallets } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function getOrCreateUser() {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  if (!kindeUser || !kindeUser.id || !kindeUser.email) {
    redirect("/");
  }

  // 1. Try to find user in DB
  const existingUser = await db.query.users.findFirst({
    where: eq(users.id, kindeUser.id),
    with: {
      wallet: true,
    },
  });

  if (existingUser) {
    // If user exists but has no wallet (edge case), create it
    if (!existingUser.wallet) {
      await db.insert(wallets).values({
        userId: kindeUser.id,
        balance: 0, // In Kobo
      });
    }
    return existingUser;
  }

  // 2. User doesn't exist, create them
  const role = kindeUser.email === process.env.ADMIN_EMAIL ? "ADMIN" : "USER";

  await db.transaction(async (tx) => {
    // Insert User
    await tx.insert(users).values({
      id: kindeUser.id,
      email: kindeUser.email!,
      firstName: kindeUser.given_name || "",
      lastName: kindeUser.family_name || "",
      role: role,
    });

    // Create Wallet (Initial balance: 0)
    await tx.insert(wallets).values({
      userId: kindeUser.id,
      balance: 0,
    });
  });

  // Return the new user
  const newUser = await db.query.users.findFirst({
    where: eq(users.id, kindeUser.id),
    with: {
      wallet: true,
    },
  });

  return newUser;
}
