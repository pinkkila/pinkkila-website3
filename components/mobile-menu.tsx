"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dialog } from "@base-ui/react/dialog"
import { Menu, X } from "lucide-react"

import { isCurrentPage, navItems, socialLinks } from "@/lib/navigation"
import { LinkPending } from "@/components/link-pending"
import { Logo } from "@/components/logo"

const DESKTOP_QUERY = "(min-width: 768px)"

// The hamburger button and the full-screen menu it opens, below 768 px.
// The menu is a modal dialog, so focus stays inside it, the page behind does
// not scroll and Escape closes it. It has its own top row with the logo and
// the X button, which lies exactly over the header.
function MobileMenu() {
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  // Close the menu if the window becomes desktop-wide.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY)
    function onChange() {
      if (query.matches) {
        setOpen(false)
      }
    }
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-foreground hover:bg-muted md:hidden"
      >
        <Menu className="size-6" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          initialFocus={closeButtonRef}
          className="group fixed inset-0 z-50 flex flex-col bg-background transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none md:hidden"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-(--header-height) shrink-0 items-center justify-between border-b border-border px-5">
            <Link
              href="/"
              aria-label="pinkkila, home"
              onClick={close}
              className="inline-flex h-11 items-center rounded-md"
            >
              <Logo />
            </Link>
            <Dialog.Close
              ref={closeButtonRef}
              aria-label="Close menu"
              className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-foreground hover:bg-muted"
            >
              <X className="size-6" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav
            aria-label="Main"
            className="flex flex-1 flex-col overflow-y-auto py-4 transition-transform duration-200 group-data-ending-style:-translate-y-2 group-data-starting-style:-translate-y-2 motion-reduce:transition-none"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isCurrentPage(pathname, item.href) ? "page" : undefined
                }
                onClick={close}
                className="relative flex min-h-15 items-center px-5 text-[22px] font-bold text-muted-foreground -outline-offset-2 aria-[current=page]:text-foreground aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-3 aria-[current=page]:before:left-0 aria-[current=page]:before:w-[3px] aria-[current=page]:before:bg-brand"
              >
                {item.label}
                <LinkPending />
              </Link>
            ))}
            <div className="mt-6 flex flex-col border-t border-border pt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex min-h-14 items-center gap-3 px-5 text-lg text-muted-foreground -outline-offset-2"
                >
                  <link.icon className="size-[22px]" />
                  {link.label}
                  <span aria-hidden="true" className="ml-auto">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export { MobileMenu }
