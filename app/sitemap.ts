import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/metadata"
import { projects } from "@/lib/projects"

// The list of all pages for search engines, served as /sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    ...projects.map((project) => `/projects/${project.slug}`),
    "/about",
  ]

  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString() }))
}
