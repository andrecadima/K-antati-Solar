import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
let db: DatabaseSync;
export function database() {
  if (process.env.VERCEL)
    throw new Error(
      "Vercel necesita DATABASE_URL con almacenamiento persistente.",
    );
  if (db) return db;
  const path = resolve(
    /*turbopackIgnore: true*/ process.env.DATABASE_PATH ||
      "./data/kantati.sqlite",
  );
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  db = new DatabaseSync(path);
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS leads(id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, zone TEXT NOT NULL,email TEXT NOT NULL,bill REAL,channel TEXT NOT NULL,comments TEXT NOT NULL,consent_at TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'Nuevo',created_at TEXT NOT NULL,idempotency TEXT UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS notes(id TEXT PRIMARY KEY,lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,body TEXT NOT NULL,created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS limits(key TEXT PRIMARY KEY,count INTEGER NOT NULL,expires INTEGER NOT NULL);`);
  return db;
}
export type Lead = {
  id: string;
  name: string;
  phone: string;
  zone: string;
  email: string;
  bill: number | null;
  channel: string;
  comments: string;
  consent_at: string;
  status: string;
  created_at: string;
};

// Cloud requests use durable PostgreSQL; local demonstrations retain SQLite.
export type SqlValue = string | number | null;
let poolPromise: Promise<import("pg").Pool> | undefined;
async function postgresPool() {
  return (poolPromise ??= (async () => {
    const [{ Pool }, { attachDatabasePool }] = await Promise.all([
      import("pg"),
      import("@vercel/functions"),
    ]);
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: 10000,
    });
    if (process.env.VERCEL) attachDatabasePool(pool);
    return pool;
  })());
}
export async function query<T = Record<string, unknown>>(
  sql: string,
  values: SqlValue[] = [],
): Promise<T[]> {
  if (process.env.DATABASE_URL) {
    let index = 0;
    const parameterized = sql.replace(/\?/g, () => "$" + ++index);
    return (await (await postgresPool()).query(parameterized, values))
      .rows as T[];
  }
  const statement = database().prepare(sql);
  if (/^\s*(SELECT|WITH)\b/i.test(sql) || /\bRETURNING\b/i.test(sql))
    return statement.all(...values) as T[];
  statement.run(...values);
  return [];
}
export async function one<T = Record<string, unknown>>(
  sql: string,
  values: SqlValue[] = [],
): Promise<T | undefined> {
  return (await query<T>(sql, values))[0];
}
