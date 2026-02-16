import { Navbar } from "@/components/Navbar";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export default async function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  let balance = 0;

  if (kindeUser) {
    const dbUser = await db.query.users.findFirst({
      where: eq(users.id, kindeUser.id),
      with: {
        wallet: true,
      },
    });

    balance = dbUser?.wallet?.balance || 0;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {kindeUser && <Navbar balance={balance} />}
      <main className="container mx-auto px-4 py-12 max-w-4xl">{children}</main>
    </div>
  );
}
