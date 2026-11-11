import { cookies } from "next/headers";
import {
  cookieName,
  originOK,
  verifyPassword,
  createSession,
  removeSession,
  limited,
  jsonBody,
  failure,
} from "@/lib/security";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!originOK(req)) return failure("Solicitud no permitida.", 403);
  if (limited("admin-login", 10))
    return failure("Demasiados intentos. Espera 15 minutos.", 429);
  try {
    const v = await jsonBody(req);
    if (
      typeof v.password !== "string" ||
      v.password.length > 200 ||
      !verifyPassword(v.password)
    )
      return failure(
        "No pudimos iniciar sesión. Revisa tus credenciales.",
        401,
      );
    (await cookies()).set(cookieName, createSession(), {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: 8 * 3600,
      path: "/",
    });
    return Response.json({ ok: true });
  } catch {
    return failure("No pudimos iniciar sesión.", 400);
  }
}
export async function DELETE(req: Request) {
  if (!originOK(req)) return failure("Solicitud no permitida.", 403);
  const c = await cookies();
  removeSession(c.get(cookieName)?.value || "");
  c.delete(cookieName);
  return Response.json({ ok: true });
}
