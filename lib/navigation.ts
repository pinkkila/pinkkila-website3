import { GitHubIcon, LinkedInIcon } from "@/components/icons"

// The navigation items of the header, the mobile menu and the footer.
const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const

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

export { isCurrentPage, navItems, socialLinks }
