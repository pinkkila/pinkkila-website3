import Image from "next/image"
import Link from "next/link"

import type { Project } from "@/lib/projects"
import { LinkPending } from "@/components/link-pending"
import { TechBadge } from "@/components/tech-badge"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const CARD_TECH_COUNT = 3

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

  return (
    <Card
      data-pending-scope
      className="relative h-full transition-shadow hover:ring-brand/50 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring"
    >
      {/* The cover is inside the padding of the card, so every card has the
          same frame around its picture. */}
      <div className="px-(--card-spacing)">
        <div className="relative">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            placeholder="blur"
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="aspect-video w-full rounded-lg border object-cover"
          />
          {/* The marker is on the cover, so it takes no height from the card
              and the text and badges of every card stay in the same places.
              It is not a link, because the whole card is one link. */}
          {project.liveDemo && (
            <p className="absolute top-2 right-2 flex items-center gap-2 rounded-full bg-background/85 px-2.5 py-1 text-sm font-bold ring-1 ring-brand/30 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-white shadow-glow"
              />
              Live demo
            </p>
          )}
        </div>
      </div>
      <CardHeader>
        <CardTitle>
          <h3>
            {/* `prefetch={true}` also downloads the content of the project
                page ahead of the click, not only its shared shell. */}
            <Link
              href={`/projects/${project.slug}`}
              prefetch={true}
              className="outline-none after:absolute after:inset-0 focus-visible:shadow-none"
            >
              {project.title}
              <LinkPending />
            </Link>
          </h3>
        </CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto">
        {/* The badges are always one row. The list is as tall as one badge,
            so a badge that does not fit wraps to a second row and is cut off
            as a whole. */}
        <ul
          aria-label="Tech"
          className="flex h-7 flex-wrap gap-2 overflow-hidden"
        >
          {shownTech.map((tech) => (
            <li key={tech}>
              <TechBadge>{tech}</TechBadge>
            </li>
          ))}
        </ul>
      </CardFooter>
    </Card>
  )
}

export { ProjectCard }
