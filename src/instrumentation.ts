/** Жергиликтүү базаны (PGlite) алдын ала ачабыз: биринчи түзүлүшү жай, окуучу жооп жөнөткөндө күтпөшү керек. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.DATABASE_URL || process.env.VERCEL) return;
  const { getDb } = await import("./db");
  await getDb().catch(() => undefined);
}
