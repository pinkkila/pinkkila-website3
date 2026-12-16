"use client"

import { useLinkStatus } from "next/link"

// Placed inside a <Link>. While the navigation of that link is pending, it
// carries `data-link-pending`. A rule in app/globals.css makes the link, or
// the card around it, pulse after a short delay. On a normal connection the
// page is already prefetched and the pulse is never seen.
function LinkPending() {
  const { pending } = useLinkStatus()

  return <span hidden data-link-pending={pending ? "" : undefined} />
}

export { LinkPending }
