"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { MailIcon, MenuIcon, XIcon } from "lucide-react"

import {
  CONTACT_EMAIL,
  isCurrentPage,
  navItems,
  socialLinks,
} from "@/lib/navigation"
import { LinkPending } from "@/components/link-pending"
import { TopLink } from "@/components/top-link"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Separator } from "@/components/ui/separator"

const DESKTOP_QUERY = "(min-width: 768px)"

// The hamburger button and the menu it opens, below 768 px. The menu is a
// drawer from the right edge. It closes with a swipe to the right, a tap
// outside it, the X button, Escape and a tap on a link. While it is open,
// focus stays inside it and the page behind does not scroll.
function MobileMenu() {
  const [open, setOpen] = useState(false)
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
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
      <DrawerTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xl"
            aria-label="Open menu"
            className="-mr-2.5 md:hidden"
          />
        }
      >
        <MenuIcon aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="flex-row items-center justify-between pr-2">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerClose
            render={
              <Button variant="ghost" size="icon-xl" aria-label="Close menu" />
            }
          >
            <XIcon aria-hidden="true" />
          </DrawerClose>
        </DrawerHeader>
        <nav
          aria-label="Main"
          className="flex flex-1 flex-col overflow-y-auto py-2"
        >
          {navItems.map((item) => (
            <TopLink
              key={item.href}
              href={item.href}
              aria-current={
                isCurrentPage(pathname, item.href) ? "page" : undefined
              }
              onClick={close}
              className="relative flex min-h-15 items-center px-4 text-[22px] font-bold text-muted-foreground -outline-offset-2 aria-[current=page]:text-foreground aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-3 aria-[current=page]:before:left-0 aria-[current=page]:before:w-[3px] aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-ring aria-[current=page]:before:shadow-glow"
            >
              {item.label}
              <LinkPending />
            </TopLink>
          ))}
          <Separator className="my-4" />
          {/* The address never wraps, because a line break after its hyphen
              would look like a hyphenated word. On a narrow phone the text is
              smaller instead, so that it fits in the drawer. */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            onClick={close}
            className="flex min-h-14 items-center gap-3 px-4 text-lg whitespace-nowrap text-muted-foreground -outline-offset-2 max-[374px]:text-base max-[344px]:text-sm"
          >
            <MailIcon className="size-[22px] shrink-0" aria-hidden="true" />
            <span className="sr-only">Email: </span>
            {CONTACT_EMAIL}
          </a>
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="flex min-h-14 items-center gap-3 px-4 text-lg text-muted-foreground -outline-offset-2"
            >
              <link.icon className="size-[22px]" />
              {link.label}
              <span aria-hidden="true" className="ml-auto">
                ↗
              </span>
            </a>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  )
}

export { MobileMenu }
