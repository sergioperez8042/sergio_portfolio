import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// One-page site: #sections are not separate URLs for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
