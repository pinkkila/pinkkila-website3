import { GitHubIcon, LinkedInIcon } from "@/components/icons"

// The navigation items of the header, the mobile menu and the footer.
const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const

// The contact address of the site. It is a mailbox made for the site, not a
// personal one.
const CONTACT_EMAIL = "petteri.pinkkila@outlook.com"

// External profile links. They open in a new tab.
const socialLinks = [
  { label: "GitHub", href: "https://github.com/pinkkila", icon: GitHubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pinkkila",
    icon: LinkedInIcon,
  },
] as const

// "Projects" is also the current page on a single project's page.
function isCurrentPage(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export { CONTACT_EMAIL, isCurrentPage, navItems, socialLinks }
