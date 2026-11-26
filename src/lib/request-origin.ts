export function originOK(req: Request) {
  const origin = req.headers.get("origin");
  const origins = [
    process.env.APP_ORIGIN,
    process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : undefined,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : undefined,
  ].filter((value): value is string => !!value);

  if (!process.env.VERCEL) {
    origins.push(...(process.env.APP_LAN_ORIGINS || "").split(",").map(value => value.trim()).filter(Boolean));
    if (!origins.length) origins.push(new URL(req.url).origin);
    // Both names address this local server. Keep protocol and port unchanged.
    for (const allowed of [...origins]) {
      const local = new URL(allowed);
      if (local.hostname === "127.0.0.1" || local.hostname === "localhost") {
        local.hostname = local.hostname === "localhost" ? "127.0.0.1" : "localhost";
        origins.push(local.origin);
      }
    }
  }

  return !!origin && origins.includes(origin);
}
