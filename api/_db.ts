import { neon } from "@neondatabase/serverless";

/**
 * DATABASE_URL is set in Vercel's Project Settings -> Environment Variables
 * once you've provisioned a Postgres database (Vercel Marketplace -> Neon,
 * or any other Postgres provider) — never committed to the repo.
 */
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(url);
}
