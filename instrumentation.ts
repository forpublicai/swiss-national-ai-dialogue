export async function register() {
  // On Vercel, `pnpm vercel-build` migrates once per deploy instead: running
  // it here would repeat on every cold start, over the pooled connection.
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.VERCEL) return;

  // Imported dynamically because instrumentation.ts is also evaluated in the
  // Edge runtime, where node:fs and node:crypto don't exist.
  const { migrateAndSeed } = await import("./db/migrate");
  await migrateAndSeed();
}
