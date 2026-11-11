import { randomUUID } from "node:crypto";
import { z } from "zod";
import { authorized, originOK, jsonBody, failure } from "@/lib/security";
import { database } from "@/lib/db";
import { leadSchema, statuses } from "@/lib/validation";
export const runtime = "nodejs";
export async function GET() {
  if (!(await authorized())) return failure("Acceso restringido.", 401);
  const d = database();
  return Response.json(
    {
      leads: d
        .prepare(
          "SELECT id,name,phone,zone,email,bill,channel,comments,consent_at,status,created_at FROM leads ORDER BY created_at DESC",
        )
        .all(),
      notes: d.prepare("SELECT * FROM notes ORDER BY created_at DESC").all(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function PATCH(req: Request) {
  if (!(await authorized())) return failure("Acceso restringido.", 401);
  if (!originOK(req)) return failure("Solicitud no permitida.", 403);
  try {
    const v = await jsonBody(req);
    const id = z.uuid().parse(v.id),
      d = database();
    if (!d.prepare("SELECT id FROM leads WHERE id=?").get(id))
      return failure("Solicitud no encontrada.", 404);
    if (v.note !== undefined) {
      const note = z.string().trim().min(1).max(2000).parse(v.note);
      d.prepare("INSERT INTO notes VALUES (?,?,?,?)").run(
        randomUUID(),
        id,
        note,
        new Date().toISOString(),
      );
    } else if (v.data) {
      const x = leadSchema.parse({ ...v.data, consent: true });
      d.prepare(
        "UPDATE leads SET name=?,phone=?,zone=?,email=?,bill=?,channel=?,comments=? WHERE id=?",
      ).run(
        x.name,
        x.phone,
        x.zone,
        x.email,
        x.bill,
        x.channel,
        x.comments,
        id,
      );
    } else {
      const status = z.enum(statuses).parse(v.status);
      d.prepare("UPDATE leads SET status=? WHERE id=?").run(status, id);
    }
    return Response.json({ ok: true });
  } catch {
    return failure("Revisa los datos e intenta de nuevo.");
  }
}
export async function DELETE(req: Request) {
  if (!(await authorized())) return failure("Acceso restringido.", 401);
  if (!originOK(req)) return failure("Solicitud no permitida.", 403);
  try {
    const v = await jsonBody(req);
    database()
      .prepare("DELETE FROM leads WHERE id=?")
      .run(z.uuid().parse(v.id));
    return Response.json({ ok: true });
  } catch {
    return failure("No pudimos eliminar la solicitud.");
  }
}
