import { defineConfig } from "@playwright/test";
import { scryptSync } from "node:crypto";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.e2e.ts",
  workers: 1,
  fullyParallel: false,
  use: {
    channel: "chrome",
    baseURL: "http://127.0.0.1:3101",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm exec next start -- --hostname 127.0.0.1 --port 3101",
    port: 3101,
    reuseExistingServer: false,
    env: {
      DATABASE_PATH: "./data/test-" + Date.now() + ".sqlite",
      ADMIN_PASSWORD_HASH:
        "test-salt:" +
        scryptSync("Solo-pruebas-2026!", "test-salt", 64).toString("hex"),
      APP_ORIGIN: "http://127.0.0.1:3101",
    },
    timeout: 60000,
  },
});
