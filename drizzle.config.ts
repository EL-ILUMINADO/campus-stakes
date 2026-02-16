import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// Load environment variables from .env.local
dotenv.config({ path: ".env.local" });

export default defineConfig({
  // Pointing to your schema in the lib folder
  schema: "./lib/db/schema.ts",

  // Where Drizzle will generate SQL migration files
  out: "./drizzle",

  // The database type
  dialect: "postgresql",

  // Connection details
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
