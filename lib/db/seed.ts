import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { users, matches, wallets, bets } from "./schema";

const DUMMY_USERS = [
  {
    id: "user_tola",
    email: "tola@example.com",
    firstName: "Tola",
    lastName: "Ade",
  },
  {
    id: "user_chidi",
    email: "chidi@example.com",
    firstName: "Chidi",
    lastName: "Obi",
  },
  {
    id: "user_zainab",
    email: "zainab@example.com",
    firstName: "Zainab",
    lastName: "Musa",
  },
  {
    id: "user_kome",
    email: "kome@example.com",
    firstName: "Kome",
    lastName: "Ese",
  },
  {
    id: "user_femi",
    email: "femi@example.com",
    firstName: "Femi",
    lastName: "Ojo",
  },
];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Returns a random amount between ₦500 and ₦50,000 (in kobo)
function randomBetAmount() {
  const amounts = [500, 1000, 2000, 5000, 10000, 20000, 50000];
  const selected = amounts[Math.floor(Math.random() * amounts.length)];
  return selected * 100;
}

async function seed() {
  // Dynamically import db after env vars are loaded
  const { db } = await import("./index");

  console.log("🌱 Seeding database...");

  try {
    // 1. Create Users (Dummies only)
    console.log("Creating dummy users...");
    const allUsers = [...DUMMY_USERS];

    for (const user of allUsers) {
      // Create User
      await db.insert(users).values(user).onConflictDoNothing();

      // Create/Fund Wallet (Give them ₦10M each for testing)
      await db
        .insert(wallets)
        .values({
          userId: user.id,
          balance: 10_000_000 * 100, // 10 million naira
        })
        .onConflictDoNothing();
    }

    // 2. Define Matches
    const liveMatches = [
      {
        teamA: "UNILAG Marines",
        teamB: "OAU Giants",
        startTime: new Date(Date.now() - 1000 * 60 * 45), // Started 45 mins ago
        status: "OPEN",
      },
      {
        teamA: "UI Pioneers",
        teamB: "FUTA Tigers",
        startTime: new Date(Date.now() - 1000 * 60 * 15), // Started 15 mins ago
        status: "OPEN",
      },
      {
        teamA: "UNN Lions",
        teamB: "ABU Zaria Kings",
        startTime: new Date(Date.now() - 1000 * 60 * 90), // Started 90 mins ago
        status: "OPEN",
      },
    ];

    const upcomingSoon = [
      { teamA: "CU Eagles", teamB: "BABCOCK Royals", delayHours: 2 },
      { teamA: "LASU Blazers", teamB: "KWASU Falcons", delayHours: 3 },
      { teamA: "BENIN Monarchs", teamB: "DELTA Titans", delayHours: 4 },
      { teamA: "JOS Miners", teamB: "BAUCHI Yankari", delayHours: 5 },
      { teamA: "ILORIN Harmony", teamB: "KOGI Confluence", delayHours: 6 },
    ];

    const upcomingLaterTags = [
      ["RIVERS Sharks", "BAYELSA Oilers"],
      ["AKWA Ibom United", "CROSS River Cavaliers"],
      ["IMO Spartans", "ABIA Warriors"],
      ["ENUGU Coal City", "ANAMBRA Light"],
      ["EBONYI Salt", "BENUE Food Basket"],
      ["PLATEAU Peace", "NASARAWA Solid"],
      ["TARABA Nature", "ADAMAWA Sunshine"],
      ["BORNO Desert", "YOBE Pride"],
      ["JIGAWA New World", "KANO Pyramid"],
      ["KATSINA Home", "ZAMFARA Gold"],
      ["SOKOTO Caliphate", "KEBBI Land"],
      ["NIGER Power", "KADUNA Crocs"],
      ["GOMBE Jewel", "BAUCHI Pearls"],
      ["EKITI Fountain", "ONDO Sunshine"],
      ["OSUN Spring", "OYO Setter"],
      ["OGUN Gateway", "LAGOS Centre"],
      ["EDO Heartbeat", "DELTA Finger"],
      ["AKWA Ibom Promise", "RIVERS Treasure"],
      ["CROSS River People", "BAYELSA Glory"],
      ["IMO Eastern Heart", "ABIA God's Own"],
      ["ENUGU Coal Camp", "ANAMBRA Onitsha"],
      ["ABUJA Unity", "NIGERIA Future"],
    ];

    console.log("Inserting matches and bets...");

    // Helper to insert match and generate bets
    const processMatch = async (
      teamA: string,
      teamB: string,
      startTime: Date,
      status: string,
    ) => {
      // Insert Match
      const [insertedMatch] = await db
        .insert(matches)
        .values({
          teamA,
          teamB,
          startTime,
          status,
        })
        .returning();

      const numBets = randomInt(5, 25);

      for (let i = 0; i < numBets; i++) {
        const randomUser =
          DUMMY_USERS[Math.floor(Math.random() * DUMMY_USERS.length)];
        const amount = randomBetAmount();

        const bias = Math.random();
        const prediction =
          bias > 0.4
            ? Math.random() > 0.5
              ? teamA
              : teamB
            : Math.random() > 0.3
              ? teamA
              : teamB;

        await db.insert(bets).values({
          userId: randomUser.id,
          matchId: insertedMatch.id,
          amount: amount,
          prediction: prediction,
          status: "PENDING",
        });
      }
    };

    // Insert Live Matches
    for (const m of liveMatches) {
      await processMatch(m.teamA, m.teamB, m.startTime, m.status);
    }

    // Insert Upcoming Soon
    for (const m of upcomingSoon) {
      await processMatch(
        m.teamA,
        m.teamB,
        new Date(Date.now() + 1000 * 60 * 60 * m.delayHours),
        "OPEN",
      );
    }

    // Insert Upcoming Later
    let dayOffset = 1;
    for (const [teamA, teamB] of upcomingLaterTags) {
      await processMatch(
        teamA,
        teamB,
        new Date(Date.now() + 1000 * 60 * 60 * 24 * dayOffset),
        "OPEN",
      );
      dayOffset += 0.2;
    }

    console.log("Seeding complete! Matches have bets.");
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

seed();
