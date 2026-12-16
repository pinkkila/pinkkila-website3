import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/metadata"

// Search engines may read every page. Served as /robots.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
