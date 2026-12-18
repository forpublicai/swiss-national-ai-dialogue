import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";

import { db } from "./index";
import { seedStudyDefinitionIfEmpty } from "../deliberations/swiss-national-ai-dialogue/server/seed-study";

// Arbitrary constant shared by every process so concurrent migrations
// mutually exclude via pg_advisory_lock. Session locks need a direct
// (unpooled) connection: through a transaction-mode pooler they don't hold.
const MIGRATION_ADVISORY_LOCK_KEY = 47_11_23;

export async function migrateAndSeed(): Promise<void> {
  const lockClient = await db.$client.connect();
  try {
    await lockClient.query("SELECT pg_advisory_lock($1)", [
      MIGRATION_ADVISORY_LOCK_KEY,
    ]);
    await migrate(db, { migrationsFolder: "./drizzle" });
  } finally {
    await lockClient.query("SELECT pg_advisory_unlock($1)", [
      MIGRATION_ADVISORY_LOCK_KEY,
    ]);
    lockClient.release();
  }
  console.log("[drizzle] Migrations applied successfully");

  await checkMigrationDrift();
  await seedStudyDefinitionIfEmpty();
}

// The drizzle migrator decides what to run purely from the newest
// `created_at` in its ledger, so a ledger advanced past a migration silently
// skips it. Refuse to start rather than serve a half-migrated schema.
async function checkMigrationDrift(): Promise<void> {
  try {
    const journal = JSON.parse(
      readFileSync("./drizzle/meta/_journal.json", "utf8"),
    ) as { entries: { tag: string }[] };
    const expected = journal.entries.map((entry) => ({
      tag: entry.tag,
      hash: createHash("sha256")
        .update(readFileSync(`./drizzle/${entry.tag}.sql`, "utf8"))
        .digest("hex"),
    }));
    const result = await db.execute(
      sql`select hash from drizzle.__drizzle_migrations`,
    );
    const appliedHashes = new Set(
      (result.rows as { hash: string }[]).map((row) => row.hash),
    );
    const missing = expected.filter((e) => !appliedHashes.has(e.hash));
    if (missing.length > 0) {
      throw new Error(
        `[drizzle] schema drift: ${missing.length} migration(s) in the journal are not applied to this database (${missing
          .map((m) => m.tag)
          .join(", ")}). Reconcile drizzle.__drizzle_migrations before deploying.`,
      );
    }
    console.log(
      `[drizzle] drift check passed — all ${expected.length} journal migrations present`,
    );
  } catch (error) {
    if (error instanceof Error && error.message.includes("schema drift")) {
      throw error;
    }
    console.error("[drizzle] drift check skipped due to error:", error);
  }
}
