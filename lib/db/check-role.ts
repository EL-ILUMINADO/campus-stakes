import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { Client } from "pg";

async function check() {
  console.log("Starting DB check with pg...");
  console.log("DB URL present:", !!process.env.DATABASE_URL);

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: true,
  });

  try {
    await client.connect();
    console.log("Connected to DB!");

    // Check Columns in users table
    const res = await client.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = 'users';
    `);

    console.log(
      "Columns in 'users' table:",
      res.rows.map((r) => r.column_name),
    );

    // Check Admin User
    const email = process.env.ADMIN_EMAIL || "lawrenceimana108@gmail.com";
    console.log("Checking for user with email:", email);

    const adminRes = await client.query(
      `
        SELECT * FROM users WHERE email = $1
    `,
      [email],
    );

    if (adminRes.rows.length > 0) {
      console.log("Admin User Found:", adminRes.rows[0]);
    } else {
      console.log("Admin User NOT found.");
    }

    await client.end();
  } catch (error) {
    console.error("Error:", error);
  }
}

check();
