import { z } from "zod";
export const statuses = [
  "Nuevo",
  "Contactado",
  "Interesado",
  "No interesado",
] as const;
export const leadSchema = z
  .object({
    name: z.string().trim().min(3, "Escribe tu nombre completo.").max(100),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s()-]{7,22}$/, "Escribe un teléfono válido.")
      .transform((s) => s.replace(/[^\d+]/g, ""))
      .refine(
        (s) =>
          s.replace(/\D/g, "").length >= 8 && s.replace(/\D/g, "").length <= 15,
        "Escribe un teléfono válido, con al menos 8 dígitos.",
      ),
    zone: z.string().trim().min(2, "Escribe tu zona o barrio.").max(100),
    email: z
      .string()
      .trim()
      .max(254)
      .refine(
        (s) => s === "" || z.email().safeParse(s).success,
        "Revisa el formato de tu correo.",
      )
      .default(""),
    bill: z
      .union([
        z
          .number()
          .min(0, "El monto no puede ser negativo.")
          .max(100000, "Revisa el monto de tu factura."),
        z.null(),
      ])
      .default(null),
    channel: z.enum(["WhatsApp", "Llamada", "Correo"]).default("WhatsApp"),
    comments: z.string().trim().max(2000).default(""),
    consent: z.literal(true, {
      error: "Necesitamos tu consentimiento para contactarte.",
    }),
  })
  .refine((d) => d.channel !== "Correo" || !!d.email, {
    path: ["email"],
    message: "Añade tu correo para usar este canal.",
  });
export type LeadInput = z.infer<typeof leadSchema>;
export function csvCell(v: unknown) {
  let s = String(v ?? "");
  if (/^[\s]*[=+@\-\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replaceAll('"', '""') + '"';
}
