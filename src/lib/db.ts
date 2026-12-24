import { pendingMigrations } from "../../scripts/migration-plan.mjs";

export type DbSource = "neon" | "pglite";

function resolveDatabaseUrl(): string | undefined {
  const fromProcess =
    typeof process !== "undefined" ? process.env?.DATABASE_URL : undefined;
  if (fromProcess && fromProcess.trim()) return fromProcess.trim();
  return undefined;
}

export const dbSource: DbSource = resolveDatabaseUrl() ? "neon" : "pglite";

export interface Sql {
  <T = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<T[]>;
  query<T = Record<string, unknown>>(
    text: string,
    params?: unknown[],
  ): Promise<T[]>;
}

const globalRef = globalThis as typeof globalThis & {
  __pgSqlPromise__?: Promise<Sql>;
  __pgliteInstance__?: Promise<import("@electric-sql/pglite").PGlite>;
  __pgliteMigrateChain__?: Promise<void>;
};

const OID_INT8 = 20;
const OID_DATE = 1082;
const OID_INTERVAL = 1186;
const identity = (v: string) => v;

type Run = <T>(text: string, params: unknown[]) => Promise<T[]>;

function toSql(run: Run): Sql {
  const sql = (async <T = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<T[]> => {
    let text = strings[0];
    for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
    return run<T>(text, values);
  }) as unknown as Sql;
  sql.query = <T = Record<string, unknown>>(text: string, params: unknown[] = []) =>
    run<T>(text, params);
  return sql;
}

function createNeonSql(url: string): Promise<Sql> {
  globalRef.__pgSqlPromise__ ??= (async () => {
    const { neon } = await import("@neondatabase/serverless");
    const client = neon(url);
    return toSql(async <T>(text: string, params: unknown[]) => {
      const rows = await client.query(text, params);
      return rows as T[];
    });
  })().catch((err) => {
    globalRef.__pgSqlPromise__ = undefined;
    throw err;
  });
  return globalRef.__pgSqlPromise__;
}

async function createPgliteSql(): Promise<Sql> {
  globalRef.__pgliteInstance__ ??= (async () => {
    const { PGlite } = await import("@electric-sql/pglite");
    // Persistent dev database (W1.8): data survives dev-server restarts
    // instead of wiping accounts/files on every boot. Neon (production)
    // never reaches this branch. Override with TROSMOS_PGLITE_DIR;
    // set it to "memory" for a throwaway instance.
    const pgliteDir =
      typeof process !== "undefined" ? process.env?.TROSMOS_PGLITE_DIR : undefined;
    const pg = new PGlite(
      pgliteDir === "memory"
        ? undefined
        : pgliteDir && pgliteDir.trim()
          ? pgliteDir.trim()
          : ".trosmos-pgdata",
      {
        parsers: {
          [OID_INT8]: Number,
          [OID_DATE]: identity,
          [OID_INTERVAL]: identity,
        },
      },
    );
    await pg.waitReady;
    await pg.exec(
      "create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    return pg;
  })().catch((err) => {
    globalRef.__pgliteInstance__ = undefined;
    throw err;
  });
  const pg = await globalRef.__pgliteInstance__;

  const migrate = async (): Promise<void> => {
    const migrations = import.meta.glob("/migrations/*.sql", {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>;
    const doneRows = await pg.query<{ name: string }>(
      "select name from _migrations",
    );
    const done = doneRows.rows.map((r) => r.name);
    for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) {
      await pg.transaction(async (tx) => {
        await tx.exec(migrations[path]);
        await tx.query("insert into _migrations (name) values ($1)", [name]);
      });
    }
  };
  const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve())
    .catch(() => undefined)
    .then(migrate);
  globalRef.__pgliteMigrateChain__ = pass;
  await pass;

  return toSql(async <T>(text: string, params: unknown[]) => {
    const result = await pg.query<T>(text, params);
    return result.rows;
  });
}

let sqlPromise: Promise<Sql> | null = null;

async function createSql(): Promise<Sql> {
  if (typeof window !== "undefined") {
    throw new Error(
      "@/lib/db is server-only — call getSql() from a createServerFn handler " +
        "or a server route loader, never from client code.",
    );
  }
  const url = resolveDatabaseUrl();
  return url ? createNeonSql(url) : createPgliteSql();
}

export function getSql(): Promise<Sql> {
  sqlPromise ??= createSql().catch((err) => {
    sqlPromise = null;
    throw err;
  });
  return sqlPromise;
}

export async function getPglite(): Promise<import("@electric-sql/pglite").PGlite> {
  if (resolveDatabaseUrl()) {
    throw new Error("getPglite() is only available when DATABASE_URL is unset.");
  }
  await createPgliteSql();
  return globalRef.__pgliteInstance__!;
}

export async function ensureDbReady(): Promise<void> {
  if (resolveDatabaseUrl()) return;
  // Skip PGlite init during Vite build/prerender (no DATABASE_URL) and when
  // auth is disabled, so a static SPA build for Cloudflare Pages doesn't crash
  // trying to start an embedded Postgres binary on Windows.
  if (
    process.env.VITE_AUTH_ENABLED === "false" ||
    (process.env.NODE_ENV === "production" && !process.env.DATABASE_URL)
  ) {
    return;
  }
  await getSql();
}
