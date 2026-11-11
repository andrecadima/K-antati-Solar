import {
  randomBytes,
  createHash,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { database } from "./db";
export const cookieName = "kantati_session";
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export function verifyPassword(password: string) {
  const encoded = process.env.ADMIN_PASSWORD_HASH || "";
  const [salt, key] = encoded.split(":");
  if (!salt || !key || key.length !== 128) return false;
  try {
    return timingSafeEqual(
      scryptSync(password, salt, 64),
      Buffer.from(key, "hex"),
    );
  } catch {
    return false;
  }
}
export async function authorized() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  return !!database()
    .prepare("SELECT 1 FROM sessions WHERE token_hash=? AND expires>?")
    .get(hash(token), Date.now());
}
export function createSession() {
  const token = randomBytes(32).toString("hex");
  database().prepare("DELETE FROM sessions WHERE expires < ?").run(Date.now());
  database()
    .prepare("INSERT INTO sessions VALUES (?,?)")
    .run(hash(token), Date.now() + 8 * 3600000);
  return token;
}
export function removeSession(token: string) {
  database()
    .prepare("DELETE FROM sessions WHERE token_hash=?")
    .run(hash(token));
}
export function originOK(req: Request) {
  const origin = req.headers.get("origin");
  return (
    !!origin && origin === (process.env.APP_ORIGIN || new URL(req.url).origin)
  );
}
export function limited(key: string, max: number, window = 15 * 60000) {
  const d = database();
  d.prepare("DELETE FROM limits WHERE expires<?").run(Date.now());
  const r = d
    .prepare(
      "INSERT INTO limits(key,count,expires) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count",
    )
    .get(hash(key), Date.now() + window) as { count: number };
  return r.count > max;
}
export async function jsonBody(req: Request) {
  if (Number(req.headers.get("content-length")) > 16000)
    throw new Error("SIZE");
  const text = await req.text();
  if (text.length > 16000) throw new Error("SIZE");
  return JSON.parse(text);
}
export const failure = (message: string, status = 400) =>
  Response.json({ error: message }, { status });
