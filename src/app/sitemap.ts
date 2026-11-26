import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined);
  return url
    ? [
        { url, changeFrequency: "monthly", priority: 1 },
        { url: url + "/privacidad", changeFrequency: "yearly", priority: 0.3 },
      ]
    : [];
}
