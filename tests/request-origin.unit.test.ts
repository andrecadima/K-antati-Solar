import { afterEach, describe, expect, it, vi } from "vitest";
import { originOK } from "../src/lib/request-origin";

const request = (origin?: string) =>
  new Request("http://127.0.0.1:3001/api/session", {
    headers: origin ? { origin } : {},
  });

afterEach(() => vi.unstubAllEnvs());

describe("Validación de origen", () => {
  it("solo permite la dirección LAN declarada y no la habilita en Vercel", () => {
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("APP_ORIGIN", "http://127.0.0.1:3001");
    vi.stubEnv("APP_LAN_ORIGINS", "http://192.168.1.20:3001");
    expect(originOK(request("http://192.168.1.20:3001"))).toBe(true);
    expect(originOK(request("http://192.168.1.21:3001"))).toBe(false);
    expect(originOK(request("http://192.168.1.20:3000"))).toBe(false);
    vi.stubEnv("VERCEL", "1");
    expect(originOK(request("http://192.168.1.20:3001"))).toBe(false);
  });
  it("permite ambos nombres locales conservando el protocolo y puerto", () => {
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    for (const configured of ["http://127.0.0.1:3001", "http://localhost:3001"]) {
      vi.stubEnv("APP_ORIGIN", configured);
      expect(originOK(request("http://localhost:3001"))).toBe(true);
      expect(originOK(request("http://127.0.0.1:3001"))).toBe(true);
      for (const origin of [undefined, "null", "http://localhost:3000", "https://localhost:3001", "https://example.com", "http://localhost.evil.test:3001"])
        expect(originOK(request(origin))).toBe(false);
    }
  });

  it("mantiene la coincidencia exacta en Vercel", () => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("APP_ORIGIN", "http://127.0.0.1:3001");
    vi.stubEnv("VERCEL_URL", "kantati-preview.vercel.app");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "kantati.vercel.app");
    expect(originOK(request("http://localhost:3001"))).toBe(false);
    expect(originOK(request("https://kantati-preview.vercel.app"))).toBe(true);
    expect(originOK(request("https://kantati.vercel.app"))).toBe(true);
    expect(originOK(request("https://example.com"))).toBe(false);
  });
});
