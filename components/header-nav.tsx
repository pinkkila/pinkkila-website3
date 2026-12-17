"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

import { isCurrentPage, navItems } from "@/lib/navigation"
import { cn } from "@/lib/utils"
import { LinkPending } from "@/components/link-pending"
import { TopLink } from "@/components/top-link"

// The lit line is as wide as the text of a link, so it starts and ends this
// far inside the link. It is the horizontal padding of a link, `px-4`.
const LINE_INSET = 16

const LINK =
  "relative inline-flex h-11 items-center rounded-md px-4 text-base text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"

// The lit line as a part of the link itself. It is used until the sliding
// line has been measured, so the line is in the HTML from the server and is
// there before JavaScript runs.
const LINK_OWN_LINE =
  "aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-4 aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-ring aria-[current=page]:after:shadow-glow"

type Line = { left: number; width: number }

// The desktop navigation. It is a client component because it marks the
// current page. The lit line under the current page is one element that
// slides to the new link when the page changes.
function HeaderNav() {
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)
  // Where the sliding line is, or null while it is not measured, the
  // navigation is hidden or no link is the current page.
  const [line, setLine] = useState<Line | null>(null)

  // Measure the current link after every page change, and again whenever the
  // navigation changes size: when the font has loaded and when the window
  // becomes desktop-wide. The observer also reports once when it starts.
  useEffect(() => {
    const nav = navRef.current
    if (!nav) {
      return
    }
    const observer = new ResizeObserver(() => {
      const current = nav.querySelector<HTMLElement>('a[aria-current="page"]')
      // The width is 0 while the navigation is hidden, below 768 px.
      if (!current || current.offsetWidth === 0) {
        setLine(null)
        return
      }
      const left = current.offsetLeft + LINE_INSET
      const width = current.offsetWidth - 2 * LINE_INSET
      setLine((previous) =>
        previous?.left === left && previous.width === width
          ? previous
          : { left, width }
      )
    })
    observer.observe(nav)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="relative hidden items-center gap-1 md:flex"
    >
      {navItems.map((item) => (
        <TopLink
          key={item.href}
          href={item.href}
          aria-current={isCurrentPage(pathname, item.href) ? "page" : undefined}
          className={cn(LINK, !line && LINK_OWN_LINE)}
        >
          {item.label}
          <LinkPending />
        </TopLink>
      ))}
      {line && (
        <span
          aria-hidden="true"
          style={{
            width: line.width,
            transform: `translateX(${line.left}px)`,
          }}
          className="pointer-events-none absolute bottom-1.5 left-0 h-0.5 rounded-full bg-ring shadow-glow transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
        />
      )}
    </nav>
  )
}

export { HeaderNav }
