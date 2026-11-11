import { randomBytes, scryptSync } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createInterface } from "node:readline/promises";
const rl = createInterface({ input: process.stdin, output: process.stdout });
const password =
  process.env.KANTATI_ADMIN_PASSWORD ||
  (await rl.question(
    "Nueva contraseña de administrador (mínimo 14 caracteres; entrada visible en esta terminal): ",
  ));
rl.close();
if (password.length < 14) throw new Error("Usa al menos 14 caracteres.");
const salt = randomBytes(16).toString("hex");
const line = `ADMIN_PASSWORD_HASH=${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
const path = ".env.local";
const old = existsSync(path) ? readFileSync(path, "utf8") : "";
writeFileSync(
  path,
  old.replace(/^ADMIN_PASSWORD_HASH=.*\n?/m, "") + "\n" + line + "\n",
  { mode: 0o600 },
);
console.log("Hash guardado en .env.local. Reinicia el servidor.");
