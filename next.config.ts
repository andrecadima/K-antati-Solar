import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: (process.env.APP_LAN_ORIGINS || "")
    .split(",")
    .filter(Boolean)
    .map(origin => new URL(origin).hostname),
  distDir: process.env.KANTATI_TEST ? ".next-test" : ".next",
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</cinematic/hero-maqueta-mobile.webp>; rel=preload; as=image; type="image/webp"; media="(max-width: 767px)"; fetchpriority=high, </cinematic/hero-maqueta.avif>; rel=preload; as=image; type="image/avif"; media="(min-width: 768px)"; fetchpriority=high',
          },
        ],
      },

      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default config;
