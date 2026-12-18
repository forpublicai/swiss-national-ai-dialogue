/**
 * @jest-environment node
 *
 * After round 1 closed, the dialogue stays open as a practice run: sessions
 * are still stored, but flagged so no analysis counts them.
 */

process.env.DATABASE_URL ??=
  "postgresql://postgres:postgres@localhost:5433/dialogue_test";

let sessionCookie: string | undefined;
jest.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      name === "snad_session" && sessionCookie
        ? { name, value: sessionCookie }
        : undefined,
    set: jest.fn(),
    delete: jest.fn(),
  }),
}));

import path from "node:path";

import { eq, sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import type { Pool } from "pg";

import { db } from "@/db";
import { snadSessions } from "@/deliberations/swiss-national-ai-dialogue/server/db-schema";
import { createOrResumeSession } from "@/deliberations/swiss-national-ai-dialogue/server/sessions";

const originalPracticeMode = process.env.DIALOGUE_PRACTICE_MODE;

beforeAll(async () => {
  await migrate(db, {
    migrationsFolder: path.join(__dirname, "../../../../drizzle"),
  });
});

afterEach(async () => {
  sessionCookie = undefined;
  process.env.DIALOGUE_PRACTICE_MODE = originalPracticeMode;
  await db.execute(
    sql`TRUNCATE snad.sessions, snad.study_versions RESTART IDENTITY CASCADE`,
  );
});

afterAll(async () => {
  await (db.$client as Pool).end();
});

async function storedPracticeFlag(sessionId: string): Promise<boolean> {
  const [row] = await db
    .select({ practice: snadSessions.practice })
    .from(snadSessions)
    .where(eq(snadSessions.id, sessionId));
  return row!.practice;
}

describe("practice mode", () => {
  it("marks a session started in practice mode as practice", async () => {
    process.env.DIALOGUE_PRACTICE_MODE = "true";

    const session = await createOrResumeSession({ locale: "en", canton: "ZH" });

    expect(await storedPracticeFlag(session.sessionId)).toBe(true);
  });
});
