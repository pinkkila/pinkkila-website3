"use client"

import { useSyncExternalStore } from "react"

const SCROLL_LIMIT = 8

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

function getSnapshot() {
  return window.scrollY > SCROLL_LIMIT
}

function getServerSnapshot() {
  return false
}

// The <header> element. It sets `data-scrolled` when the page is scrolled
// more than 8 px. The look of the scrolled state is CSS on that attribute.
function HeaderFrame({ children }: { children: React.ReactNode }) {
  const scrolled = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  return (
    <header
      data-scrolled={scrolled ? "" : undefined}
      className="sticky top-0 z-40 h-(--header-height) border-b border-transparent transition-colors duration-250 data-scrolled:border-border data-scrolled:bg-background/80 data-scrolled:backdrop-blur-md motion-reduce:transition-none"
    >
      {children}
    </header>
  )
}

export { HeaderFrame }
