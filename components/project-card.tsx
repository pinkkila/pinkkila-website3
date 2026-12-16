import Image from "next/image"
import Link from "next/link"

import type { Project } from "@/lib/projects"
import { LinkPending } from "@/components/link-pending"
import { TechBadge } from "@/components/tech-badge"

const CARD_TECH_COUNT = 4

// The card of a project, on Home and on the Projects page. The link is on the
// title and is stretched over the whole card, so the whole card is one link
// and a screen reader reads the title as the link text.
function ProjectCard({
  project,
  eager = false,
}: {
  project: Project
  // The first row of cards loads its images at once, the rest lazily.
  eager?: boolean
}) {
  const shownTech = project.tech.slice(0, CARD_TECH_COUNT)
  const hiddenTechCount = project.tech.length - shownTech.length

  return (
    <article
      data-pending-scope
      className="relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-white/25 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring"
    >
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        className="aspect-video w-full border-b border-border object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl leading-tight font-bold">
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {project.title}
            <LinkPending />
          </Link>
        </h3>
        <p className="text-base text-muted-foreground">{project.summary}</p>
        <ul aria-label="Tech" className="mt-auto flex flex-wrap gap-2 pt-2">
          {shownTech.map((tech) => (
            <li key={tech}>
              <TechBadge>{tech}</TechBadge>
            </li>
          ))}
          {hiddenTechCount > 0 && (
            <li>
              <TechBadge aria-label={`and ${hiddenTechCount} more`}>
                +{hiddenTechCount}
              </TechBadge>
            </li>
          )}
        </ul>
      </div>
    </article>
  )
}

export { ProjectCard }
