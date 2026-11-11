import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
let db: DatabaseSync;
export function database() {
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
