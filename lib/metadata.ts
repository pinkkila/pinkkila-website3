import type { Metadata } from "next"

// The address of the site. Addresses in the page metadata, the sitemap and
// the robots file are built from it.
const SITE_URL = "https://www.pinkkila.com"

const SITE_NAME = "pinkkila"

// The title of Home, and of any page that sets no title.
const HOME_TITLE = "Petteri Pinkkilä | Full-stack Web Developer"

// The image of link previews, the same for every page. The file is
// public/opengraph-image.png.
const PREVIEW_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "pinkkila. Petteri Pinkkilä, Full-stack Web Developer.",
}

// The link preview fields that are the same on every page. A page that sets
// `openGraph` replaces the whole object of the layout above it, so every
// place that sets it starts from these.
const sharedOpenGraph: NonNullable<Metadata["openGraph"]> = {
  siteName: SITE_NAME,
  type: "website",
  locale: "en_US",
  images: [PREVIEW_IMAGE],
}

// The metadata of one page: the title of the browser tab, the description
// for search engines, the address of the page and the same texts for link
// previews.
function pageMetadata({
  title,
  description,
  path,
  fullTitle = `${title} | ${SITE_NAME}`,
}: {
  // Without the site name. The root layout adds " | pinkkila".
  title: string
  // One or two sentences, at most 160 characters.
  description: string
  // The path of the page, for example "/projects".
  path: string
  // Set only when the title is not "<title> | pinkkila".
  fullTitle?: string
}): Metadata {
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      title: fullTitle,
      description,
      url: path,
    },
  }
}

export { HOME_TITLE, pageMetadata, sharedOpenGraph, SITE_NAME, SITE_URL }
