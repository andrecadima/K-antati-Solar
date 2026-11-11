import { authorized, failure } from "@/lib/security";
import { database, type Lead } from "@/lib/db";
import { csvCell } from "@/lib/validation";
export const runtime = "nodejs";
export async function GET(req: Request) {
  if (!(await authorized())) return failure("Acceso restringido.", 401);
  const u = new URL(req.url),
    q = (u.searchParams.get("q") || "").toLowerCase(),
    status = u.searchParams.get("status");
  const leads = (
    database()
      .prepare("SELECT * FROM leads ORDER BY created_at DESC")
      .all() as Lead[]
  ).filter(
    (l) =>
      (!status || l.status === status) &&
      `${l.name} ${l.phone} ${l.email}`.toLowerCase().includes(q),
  );
  const rows = [
    [
      "Nombre",
      "Teléfono",
      "Zona",
      "Correo",
      "Factura BOB",
      "Canal",
      "Comentarios",
      "Estado",
      "Consentimiento",
      "Recibido",
      "Notas internas",
    ],
    ...leads.map((l) => [
      l.name,
      l.phone,
      l.zone,
      l.email,
      l.bill,
      l.channel,
      l.comments,
      l.status,
      l.consent_at,
      l.created_at,
      database()
        .prepare("SELECT body FROM notes WHERE lead_id=? ORDER BY created_at")
        .all(l.id)
        .map((n) => n.body)
        .join(" | "),
    ]),
  ];
  return new Response(
    "\uFEFF" + rows.map((r) => r.map(csvCell).join(";")).join("\r\n"),
    {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="kantati-solicitudes-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    },
  );
}
