import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://rishabh-c.vercel.app";

  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/casestudy/dashboard`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/casestudy/chestnut`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/casestudy/onboarding`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/casestudy/design-system`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/casestudy/cricmax`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/casestudy/omny`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/casestudy/prototype-to-production`, changeFrequency: "monthly", priority: 0.9 }
  ];
}
