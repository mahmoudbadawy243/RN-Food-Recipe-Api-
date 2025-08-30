import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { ENV } from "./env.js";
import * as schema from "../db/schema.js";

// Resolve connection string from multiple possible env var names (Railway/Neon)
const CONNECTION_STRING =
  ENV.DATABASE_URL ||
  process.env.NEON_DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_DATABASE_URL;

if (!CONNECTION_STRING) {
  throw new Error(
    "DATABASE_URL is not set. Please configure an environment variable named `DATABASE_URL` (preferred) or one of `NEON_DATABASE_URL`, `POSTGRES_URL`, `POSTGRES_DATABASE_URL` with your Postgres connection string."
  );
}

const sql = neon(CONNECTION_STRING);
export const db = drizzle(sql, { schema });
