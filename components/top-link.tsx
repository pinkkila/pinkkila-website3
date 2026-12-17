"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

// A link of the header, the mobile menu or the footer. If it points to the
// page that is already open, a click scrolls to the top. Next.js keeps the
// scroll position in that case, so without this the click would do nothing.
function TopLink({
  href,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event)
        // A click with a modifier key opens the link in a new tab or window,
        // so this page stays where it is.
        const plainClick =
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        if (plainClick && pathname === href) {
          // The scroll is animated, unless the visitor has asked for less
          // motion.
          const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
          window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth",
          })
        }
      }}
      {...props}
    />
  )
}

export { TopLink }
