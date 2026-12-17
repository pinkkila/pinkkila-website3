import { cacheLife } from "next/cache"
import { MailIcon } from "lucide-react"

import { CONTACT_EMAIL, navItems, socialLinks } from "@/lib/navigation"
import { FooterYear } from "@/components/footer-year"
import { LinkPending } from "@/components/link-pending"
import { Logo } from "@/components/logo"
import { TopLink } from "@/components/top-link"

// Reading the time is request-time data, so it is cached. The pages stay
// static and the year is written into them on the server.
async function getYear() {
  "use cache"
  cacheLife("max")
  return new Date().getFullYear()
}

async function SiteFooter() {
  const year = await getYear()

  return (
    <footer className="border-t border-border">
      <div className="page-container flex flex-col items-center gap-3 py-10">
        <TopLink
          href="/"
          aria-label="pinkkila, home"
          className="inline-flex h-11 items-center rounded-md"
        >
          <Logo />
        </TopLink>
        <nav aria-label="Footer" className="flex flex-col items-center">
          <div className="flex flex-wrap justify-center">
            {navItems.map((item) => (
              <TopLink
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-md px-4 text-base text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
                <LinkPending />
              </TopLink>
            ))}
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            <MailIcon className="size-[18px]" aria-hidden="true" />
            <span className="sr-only">Email: </span>
            {CONTACT_EMAIL}
          </a>
          <div className="flex flex-wrap justify-center">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-base text-muted-foreground transition-colors hover:text-foreground"
              >
                <link.icon className="size-[18px]" />
                {link.label}
              </a>
            ))}
          </div>
        </nav>
        <p className="text-center text-sm text-muted-foreground">
          © <FooterYear year={year} /> pinkkila. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export { SiteFooter }
