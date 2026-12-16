import type { Metadata } from "next"
import Link from "next/link"

import { LinkPending } from "@/components/link-pending"
import { buttonVariants } from "@/components/ui/button"

// Only the title is set. Next.js marks a not-found page as `noindex`.
export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <div className="page-container flex flex-col items-center gap-6 py-24 text-center md:py-32">
      <h1 className="text-3xl leading-tight font-black tracking-tight md:text-4xl">
        Page not found
      </h1>
      <p className="max-w-prose text-base leading-relaxed text-muted-foreground md:text-lg">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className={buttonVariants({ size: "xl" })}>
        Go to home
        <LinkPending />
      </Link>
    </div>
  )
}
