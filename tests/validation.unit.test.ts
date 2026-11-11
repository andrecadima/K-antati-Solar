import { describe, it, expect } from "vitest";
import { leadSchema, csvCell } from "../src/lib/validation";
const good = {
  name: "Persona de prueba",
  phone: "+591 70000001",
  zone: "Zona de prueba",
  consent: true,
};
describe("Datos públicos y exportación", () => {
  it("valida y normaliza sin inventar campos opcionales", () => {
    const v = leadSchema.parse(good);
    expect(v.phone).toBe("+59170000001");
    expect(v.bill).toBe(null);
  });
  it("rechaza consentimiento ausente, correo inválido y factura negativa", () => {
    for (const change of [
      { consent: false },
      { email: "invalido" },
      { bill: -1 },
      { channel: "Correo" },
    ])
      expect(leadSchema.safeParse({ ...good, ...change }).success).toBe(false);
  });
  it("limita entradas extensas", () =>
    expect(
      leadSchema.safeParse({ ...good, comments: "a".repeat(2001) }).success,
    ).toBe(false));
  it("neutraliza fórmulas y escapa CSV", () => {
    expect(csvCell(' =HYPERLINK("x")')).toContain("' =HYPERLINK");
    expect(csvCell('a"b')).toBe('"a""b"');
  });
});
