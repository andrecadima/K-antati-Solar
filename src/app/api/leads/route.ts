import { randomUUID } from "node:crypto";
import { database } from "@/lib/db";
import { leadSchema } from "@/lib/validation";
import { originOK, jsonBody, failure, limited } from "@/lib/security";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!originOK(req)) return failure("Solicitud no permitida.", 403);
  try {
    const raw = await jsonBody(req);
    if (raw.website) return failure("Solicitud no válida.");
    const parsed = leadSchema.safeParse(raw);
    if (!parsed.success)
      return Response.json(
        {
          error: "Revisa los campos indicados.",
          fields: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    const key = req.headers.get("idempotency-key");
    if (!key || !/^[-\w]{16,100}$/.test(key))
      return failure("Identificador de solicitud no válido.");
    const d = database();
    if (d.prepare("SELECT id FROM leads WHERE idempotency=?").get(key))
      return Response.json({ ok: true });
    if (limited("public-registration", 120, 60000))
      return failure(
        "Hay muchas solicitudes. Espera un momento e intenta de nuevo.",
        429,
      );
    const v = parsed.data,
      now = new Date().toISOString();
    d.prepare(
      "INSERT OR IGNORE INTO leads(id,name,phone,zone,email,bill,channel,comments,consent_at,created_at,idempotency) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
    ).run(
      randomUUID(),
      v.name,
      v.phone,
      v.zone,
      v.email,
      v.bill,
      v.channel,
      v.comments,
      now,
      now,
      key,
    );
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    return failure(
      "No pudimos guardar tu solicitud. Conserva tus datos e intenta de nuevo.",
      500,
    );
  }
}
