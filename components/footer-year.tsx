"use client"

import { useSyncExternalStore } from "react"

function subscribe() {
  return () => {}
}

function getCurrentYear() {
  return new Date().getFullYear()
}

// Shows the year that was written into the page on the server, and corrects
// it in the browser if the year has changed since then.
function FooterYear({ year }: { year: number }) {
  const currentYear = useSyncExternalStore(
    subscribe,
    getCurrentYear,
    () => year
  )

  return <>{currentYear}</>
}

export { FooterYear }
