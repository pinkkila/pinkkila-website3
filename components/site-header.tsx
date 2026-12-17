import { socialLinks } from "@/lib/navigation"
import { HeaderFrame } from "@/components/header-frame"
import { HeaderNav } from "@/components/header-nav"
import { Logo } from "@/components/logo"
import { MobileMenu } from "@/components/mobile-menu"
import { TopLink } from "@/components/top-link"

// Mobile: logo and hamburger button. From 768 px: logo, centered navigation
// and the profile icons, in a three-column grid.
function SiteHeader() {
  return (
    <HeaderFrame>
      <div className="page-container flex h-full items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <TopLink
          href="/"
          aria-label="pinkkila, home"
          className="inline-flex h-11 items-center justify-self-start rounded-md"
        >
          <Logo />
        </TopLink>
        <HeaderNav />
        <div className="-mr-[11px] hidden items-center justify-self-end md:flex">
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <link.icon className="size-[22px]" />
            </a>
          ))}
        </div>
        <MobileMenu />
      </div>
    </HeaderFrame>
  )
}

export { SiteHeader }
