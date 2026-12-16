import type { Metadata } from "next"
import { Geist_Mono, Lato } from "next/font/google"

import "./globals.css"
import {
  HOME_TITLE,
  sharedOpenGraph,
  SITE_NAME,
  SITE_URL,
} from "@/lib/metadata"
import { cn } from "@/lib/utils"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false,
})

// Pages set their own title and description with `pageMetadata`. The
// template is for a page that sets only a title, such as the not-found page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: HOME_TITLE,
  },
  openGraph: sharedOpenGraph,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("dark antialiased", lato.variable, geistMono.variable)}
    >
      <body className="flex min-h-svh flex-col">
        <a
          href="#content"
          className="fixed top-3 left-3 z-60 -translate-y-[200%] rounded-md bg-primary px-4 py-2 text-base font-bold text-primary-foreground focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
