import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: {
    default: "Campus Stakes | The Pot",
    template: "%s | Campus Stakes",
  },
  description:
    "The #1 social betting platform for Nigerian universities. Support your school, predict match outcomes, and win daily payouts. Real rivalries, real money.",
  keywords: [
    "university betting",
    "campus stakes",
    "nigerian students",
    "football betting",
    "unilag",
    "oau",
    "covenant university",
    "social betting",
  ],
  authors: [{ name: "The Pot Team" }],
  creator: "The Pot",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: process.env.KINDE_SITE_URL,
    title: "Campus Stakes | Win Big with Your School Spirit",
    description:
      "Join thousands of students betting on inter-university matches. Instant withdrawals, secure wallet.",
    siteName: "Campus Stakes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Stakes | The Pot",
    description: "Social staking for university clubs. Join the rivalry.",
    creator: "@thepot_ng",
  },
  metadataBase: new URL(process.env.KINDE_SITE_URL || "http://localhost:3000"),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  let balance = 0;

  if (kindeUser) {
    // Fetch user's wallet balance
    const dbUser = await db.query.users.findFirst({
      where: eq(users.id, kindeUser.id),
      with: {
        wallet: true,
      },
    });

    balance = dbUser?.wallet?.balance || 0;
  }

  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-zinc-950 text-zinc-100 antialiased`}
      >
        {kindeUser && <Navbar balance={balance} />}
        <main className="max-w-7xl mx-auto min-h-screen border-x border-zinc-800 pb-20">
          {children}
        </main>
        <ScrollToTop />
      </body>
    </html>
  );
}
