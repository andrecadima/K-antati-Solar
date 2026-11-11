import { loadEnvFile } from "node:process";
try {
  loadEnvFile(".env.local");
} catch {}
import { DatabaseSync, backup } from "node:sqlite";
import { mkdirSync } from "node:fs";
const source = process.env.DATABASE_PATH || "./data/kantati.sqlite";
mkdirSync("backups", { recursive: true, mode: 0o700 });
const target = `backups/kantati-${new Date().toISOString().replaceAll(":", "-")}.sqlite`;
const db = new DatabaseSync(source, { readOnly: true });
await backup(db, target);
db.close();
console.log(target);
