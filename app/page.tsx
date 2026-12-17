import Link from "next/link"
import { ArrowRightIcon, MailIcon } from "lucide-react"

import { HOME_TITLE, pageMetadata } from "@/lib/metadata"
import { CONTACT_EMAIL } from "@/lib/navigation"
import { getSelectedProjects } from "@/lib/projects"
import { LinkPending } from "@/components/link-pending"
import { ProjectGrid } from "@/components/project-grid"
import { buttonVariants } from "@/components/ui/button"

export const metadata = pageMetadata({
  title: HOME_TITLE,
  fullTitle: HOME_TITLE,
  description:
    "Portfolio of Petteri Pinkkilä, a full-stack web developer who builds reliable, secure and well-tested web applications.",
  path: "/",
})

// Home is a short page with two parts: the hero and the selected projects.
export default function HomePage() {
  return (
    <div className="page-container flex flex-col gap-16 page-padding md:gap-24">
      <section className="flex flex-col gap-6 md:pt-8">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl leading-tight font-black tracking-tight text-white text-shadow-glow md:text-6xl">
            Petteri Pinkkilä
          </h1>
          <p className="text-xl font-bold text-muted-foreground md:text-2xl">
            Full-stack Web Developer
          </p>
        </div>
        <p className="max-w-prose text-base leading-relaxed text-balance md:text-lg">
          I focus on understanding what&apos;s actually needed and making sure I
          deliver it as reliable, secure and well-tested software.
        </p>
        <div className="mt-2 flex flex-wrap gap-3 md:mt-4">
          {/* The label is the address itself, so a visitor without a mail app
              can still read and copy it. */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={buttonVariants({ size: "xl" })}
          >
            <MailIcon data-icon="inline-start" aria-hidden="true" />
            <span className="sr-only">Email: </span>
            {CONTACT_EMAIL}
          </a>
          <Link
            href="/about"
            className={buttonVariants({ variant: "outline", size: "xl" })}
          >
            About me
            <LinkPending />
          </Link>
        </div>
      </section>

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
