"use client"

import { usePathname } from "next/navigation"

import { isCurrentPage, navItems } from "@/lib/navigation"
import { LinkPending } from "@/components/link-pending"
import { TopLink } from "@/components/top-link"

// The desktop navigation. It is a client component because it marks the
// current page.
function HeaderNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
      {navItems.map((item) => (
        <TopLink
          key={item.href}
          href={item.href}
          aria-current={isCurrentPage(pathname, item.href) ? "page" : undefined}
          className="relative inline-flex h-11 items-center rounded-md px-4 text-base text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-4 aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-ring aria-[current=page]:after:shadow-glow"
        >
          {item.label}
          <LinkPending />
        </TopLink>
      ))}
    </nav>
  )
}

export { HeaderNav }
