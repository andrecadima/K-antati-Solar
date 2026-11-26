import { randomUUID } from "node:crypto";
import { z } from "zod";
import { authorized, originOK, jsonBody, failure } from "@/lib/security";
import { one, query } from "@/lib/db";
import { leadSchema, statuses } from "@/lib/validation";
export const runtime = "nodejs";
export async function GET() {
  if (!(await authorized())) return failure("Acceso restringido.", 401);
  const [leads, notes] = await Promise.all([
    query(
      "SELECT id,name,phone,zone,email,bill,channel,comments,consent_at,status,created_at FROM leads ORDER BY created_at DESC",
    ),
    query("SELECT * FROM notes ORDER BY created_at DESC"),
  ]);
  return Response.json(
    { leads, notes },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function PATCH(req: Request) {
  if (!(await authorized())) return failure("Acceso restringido.", 401);
  if (!originOK(req)) return failure("Solicitud no permitida.", 403);
  try {
    const v = await jsonBody(req),
      id = z.uuid().parse(v.id);
    if (!(await one("SELECT id FROM leads WHERE id=?", [id])))
      return failure("Solicitud no encontrada.", 404);
    if (v.note !== undefined)
      await query("INSERT INTO notes VALUES (?,?,?,?)", [
        randomUUID(),
        id,
        z.string().trim().min(1).max(2000).parse(v.note),
        new Date().toISOString(),
      ]);
    else if (v.data) {
      const x = leadSchema.parse({ ...v.data, consent: true });
      await query(
        "UPDATE leads SET name=?,phone=?,zone=?,email=?,bill=?,channel=?,comments=? WHERE id=?",
        [x.name, x.phone, x.zone, x.email, x.bill, x.channel, x.comments, id],
      );
    } else
      await query("UPDATE leads SET status=? WHERE id=?", [
        z.enum(statuses).parse(v.status),
        id,
      ]);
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
    await query("DELETE FROM leads WHERE id=?", [z.uuid().parse(v.id)]);
    return Response.json({ ok: true });
  } catch {
    return failure("No pudimos eliminar la solicitud.");
  }
}
