import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  return url
    ? [
        { url, changeFrequency: "monthly", priority: 1 },
        { url: url + "/privacidad", changeFrequency: "yearly", priority: 0.3 },
      ]
    : [];
}
