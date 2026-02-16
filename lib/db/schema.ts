import { pgTable, text, timestamp, integer, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// USERS (Matches Kinde ID)
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  role: text("role").default("USER").notNull(),
  status: text("status").default("ACTIVE").notNull(), // 'ACTIVE', 'SUSPENDED', 'BANNED'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ one }) => ({
  wallet: one(wallets, {
    fields: [users.id],
    references: [wallets.userId],
  }),
}));

// WALLETS
export const wallets = pgTable("wallets", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  balance: integer("balance").default(0).notNull(), // STORE IN KOBO! (100 kobo = 1 Naira)
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 3. MATCHES (The Events)
export const matches = pgTable("matches", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamA: text("team_a").notNull(),
  teamB: text("team_b").notNull(),
  startTime: timestamp("start_time").notNull(),
  status: text("status").default("OPEN").notNull(), // 'OPEN', 'LOCKED', 'ENDED'
  winner: text("winner"), // 'TEAM_A' or 'TEAM_B' (Null until settled)
  platformFee: integer("platform_fee").default(5).notNull(), // Platform fee percentage (5 = 5%)
  settledAt: timestamp("settled_at"), // When the match was settled
});

// 4. BETS (The Stakes)
export const bets = pgTable("bets", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  matchId: uuid("match_id")
    .notNull()
    .references(() => matches.id),
  amount: integer("amount").notNull(), // In Kobo
  prediction: text("prediction").notNull(), // 'TEAM_A' or 'TEAM_B'
  status: text("status").default("PENDING").notNull(), // 'PENDING', 'WON', 'LOST'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
