import { networkInterfaces } from "node:os";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const addresses = [...new Set(Object.values(networkInterfaces()).flat()
  .filter(address => address && address.family === "IPv4" && !address.internal)
  .map(address => address.address)
  .filter(address => /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address)))];
if (!addresses.length) throw new Error("Conecta tu equipo a una red local e intenta nuevamente.");
const origins = addresses.map(address => `http://${address}:3001`);
console.log("Acceso en la misma red:", origins.join(", "));
const require = createRequire(import.meta.url);
const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--hostname", "0.0.0.0", "--port", "3001"], {
  stdio: "inherit",
  env: { ...process.env, APP_LAN_ORIGINS: origins.join(",") },
});
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
child.on("error", error => { console.error(error.message); process.exitCode = 1; });
child.on("exit", code => { process.exitCode = code ?? 0; });
