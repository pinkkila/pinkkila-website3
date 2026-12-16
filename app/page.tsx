import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { HOME_TITLE, pageMetadata } from "@/lib/metadata"
import { getSelectedProjects } from "@/lib/projects"
import { LinkPending } from "@/components/link-pending"
import { ProjectGrid } from "@/components/project-grid"
import { TechBadge } from "@/components/tech-badge"
import { buttonVariants } from "@/components/ui/button"

const mainStack = [
  "Java",
  "Spring Boot",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
  "AWS",
  "Docker",
]

export const metadata = pageMetadata({
  title: HOME_TITLE,
  fullTitle: HOME_TITLE,
  description:
    "Portfolio of Petteri Pinkkilä, a full-stack web developer who builds reliable, secure and well-tested web applications with Java, Spring Boot and React.",
  path: "/",
})

// Home is a short page with three parts: the hero, the main stack and the
// selected projects.
export default function HomePage() {
  return (
    <div className="page-container flex flex-col gap-16 page-padding md:gap-24">
      <div className="flex flex-col gap-10 md:pt-8">
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl leading-tight font-black tracking-tight md:text-6xl">
              Petteri Pinkkilä
            </h1>
            <p className="text-xl font-bold text-brand md:text-2xl">
              Full-stack Web Developer
            </p>
          </div>
          <p className="max-w-prose text-base leading-relaxed text-balance md:text-lg">
            I build reliable, secure and well-tested web applications with Java,
            Spring Boot and React.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className={buttonVariants({ size: "xl" })}>
              Explore projects
              <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              <LinkPending />
            </Link>
            <Link
              href="/about"
              className={buttonVariants({ variant: "outline", size: "xl" })}
            >
              About me
              <LinkPending />
            </Link>
          </div>
        </section>

        <section aria-labelledby="main-stack" className="flex flex-col gap-3">
          <h2 id="main-stack" className="text-sm text-muted-foreground">
            Main stack
          </h2>
          <ul className="flex flex-wrap gap-2">
            {mainStack.map((tech) => (
              <li key={tech}>
                <TechBadge>{tech}</TechBadge>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section
        aria-labelledby="selected-projects"
        className="flex flex-col gap-6"
      >
        <h2 id="selected-projects" className="text-2xl font-bold">
          Selected projects
        </h2>
        <ProjectGrid projects={getSelectedProjects()} />
        <Link
          href="/projects"
          className={buttonVariants({
            variant: "outline",
            size: "xl",
            className: "self-start",
          })}
        >
          All projects
          <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          <LinkPending />
        </Link>
      </section>
    </div>
  )
}
