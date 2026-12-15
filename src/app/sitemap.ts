import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/themes/mirel`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${site.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/docs`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${site.url}/support`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacy`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
