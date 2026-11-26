import {
  randomBytes,
  createHash,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { one, query } from "./db";
export { originOK } from "./request-origin";
export const cookieName =
  process.env.SESSION_COOKIE_NAME || "kantati_cinematic_session";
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
  return !!(await one(
    "SELECT 1 FROM sessions WHERE token_hash=? AND expires>?",
    [hash(token), Date.now()],
  ));
}
export async function createSession() {
  const token = randomBytes(32).toString("hex");
  await query("DELETE FROM sessions WHERE expires < ?", [Date.now()]);
  await query("INSERT INTO sessions VALUES (?,?)", [
    hash(token),
    Date.now() + 8 * 3600000,
  ]);
  return token;
}
export async function removeSession(token: string) {
  await query("DELETE FROM sessions WHERE token_hash=?", [hash(token)]);
}
export async function limited(key: string, max: number, window = 15 * 60000) {
  await query("DELETE FROM limits WHERE expires<?", [Date.now()]);
  const r = await one<{ count: number }>(
    "INSERT INTO limits(key,count,expires) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=limits.count+1 RETURNING count",
    [hash(key), Date.now() + window],
  );
  return (r?.count ?? max + 1) > max;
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
