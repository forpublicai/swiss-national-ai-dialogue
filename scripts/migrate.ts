// Applies migrations and seeds the questionnaire, for hosts where the app
// can't migrate on boot (Vercel). Prefers the direct connection: Neon's
// pooled URL can't hold the advisory lock.
async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) {
    console.warn("[migrate] DATABASE_URL is not set; skipping migrations.");
    return;
  }
  process.env.DATABASE_URL = url;

  const { migrateAndSeed } = await import("../db/migrate");
  await migrateAndSeed();
}

main().then(
  () => process.exit(0),
  (error) => {
    console.error(error);
    process.exit(1);
  },
);
