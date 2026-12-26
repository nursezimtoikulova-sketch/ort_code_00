import type { NodePgDatabase } from "drizzle-orm/node-postgres";

/**
 * DATABASE_URL бар болсо — кадимки PostgreSQL.
 * Жок болсо — орнотууну талап кылбаган жергиликтүү база (PGlite, .data/ папкасында).
 * Байланыш биринчи суроодо гана ачылат, ошондуктан `next build` базасыз да иштейт.
 */
type Db = NodePgDatabase;

const globalForDb = globalThis as typeof globalThis & { __ortDb?: Promise<Db> };

async function connect(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const [{ drizzle }, { Pool }] = await Promise.all([
      import("drizzle-orm/node-postgres"),
      import("pg"),
    ]);
    return drizzle(new Pool({ connectionString: url }));
  }

  if (process.env.VERCEL) {
    throw new Error("DATABASE_URL is required on Vercel");
  }

  const [{ PGlite }, { drizzle }, { migrate }, { mkdir }] = await Promise.all([
    import("@electric-sql/pglite"),
    import("drizzle-orm/pglite"),
    import("drizzle-orm/pglite/migrator"),
    import("node:fs/promises"),
  ]);
  await mkdir(".data", { recursive: true });
  const local = drizzle(new PGlite(".data/pglite"));
  await migrate(local, { migrationsFolder: "./drizzle" });
  return local as unknown as Db;
}

export function getDb(): Promise<Db> {
  globalForDb.__ortDb ??= connect().catch((err: unknown) => {
    globalForDb.__ortDb = undefined; // кийинки суроодо кайра аракет кылабыз
    console.error("[db]", err);
    throw err;
  });
  return globalForDb.__ortDb;
}
