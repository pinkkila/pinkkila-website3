import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import {
  getAdjacentProjects,
  getProject,
  projects,
  type Project,
} from "@/lib/projects"
import { pageMetadata } from "@/lib/metadata"
import { cn } from "@/lib/utils"
import { GitHubIcon } from "@/components/icons"
import { LinkPending } from "@/components/link-pending"
import { TechBadge } from "@/components/tech-badge"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

// The buttons that are links use `buttonVariants` on an <a>, as the shadcn
// docs say: a Base UI `Button` would give the link the role "button".

// Every project page is built ahead of time.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

// The title is the project title and the description is its summary.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: "Page not found" }
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  })
}

const IMAGE_SIZES = "(min-width: 1152px) 1152px, 100vw"

// The whole page depends on the slug, so it has no part that all project
// pages share and that could be shown before the slug is known. Opening it is
// therefore allowed to wait for the page. In practice there is no wait: the
// links to project pages use `prefetch={true}`, which downloads the whole page
// ahead of the click.
export const instant = false

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    notFound()
  }

  const { previous, next } = getAdjacentProjects(slug)

  return (
    <article className="page-container flex flex-col gap-10 page-padding md:gap-12">
      <header className="flex flex-col gap-5">
        <Link
          href="/projects"
          className="-ml-1 inline-flex min-h-11 items-center gap-2 self-start rounded-md px-1 text-base text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
          <LinkPending />
        </Link>
        <h1 className="text-3xl leading-tight font-black tracking-tight md:text-4xl">
          {project.title}
        </h1>
        <p className="max-w-prose text-base leading-relaxed text-muted-foreground md:text-lg">
          {project.summary}
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-3">
            {project.liveDemo && (
              <a
                href={project.liveDemo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "xl" })}
              >
                View live demo
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "xl" })}
            >
              <GitHubIcon data-icon="inline-start" />
              View on GitHub
            </a>
          </div>
          {project.liveDemo?.note && (
            <p className="text-sm text-muted-foreground">
              Live demo: {project.liveDemo.note}
            </p>
          )}
        </div>
      </header>

      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        placeholder="blur"
        loading="eager"
        sizes={IMAGE_SIZES}
        className="aspect-video w-full rounded-xl border border-border object-cover"
      />

      {/* From 1024 px the tech list is beside the text. */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,65ch)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-10">
          <div className="flex max-w-prose flex-col gap-5 text-base leading-relaxed md:text-lg">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {project.highlights && (
            <section
              aria-labelledby="what-i-built"
              className="flex flex-col gap-4"
            >
              <h2 id="what-i-built" className="text-2xl font-bold">
                What I built
              </h2>
              {/* The bullets are drawn as lit dots, like the dots of the
                  timeline on About. A list marker cannot glow. The role keeps
                  the list a list for screen readers when it has no markers. */}
              <ul
                role="list"
                className="flex max-w-prose flex-col gap-3 pl-5 text-base leading-relaxed md:text-lg"
              >
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative before:absolute before:top-[calc(0.8125em-3px)] before:-left-4 before:size-1.5 before:rounded-full before:bg-white before:shadow-glow"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <section aria-labelledby="tech" className="flex flex-col gap-4">
          <h2 id="tech" className="text-2xl font-bold">
            Tech
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech}>
                <TechBadge>{tech}</TechBadge>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {project.gallery && (
        <section aria-labelledby="screenshots" className="flex flex-col gap-6">
          <h2 id="screenshots" className="text-2xl font-bold">
            Screenshots
          </h2>
          {project.gallery.map((image) => (
            <Image
              key={image.src.src}
              src={image.src}
              alt={image.alt}
              placeholder="blur"
              sizes={IMAGE_SIZES}
              className="w-full rounded-xl border border-border"
            />
          ))}
        </section>
      )}

      {project.links && (
        <section aria-labelledby="links" className="flex flex-col gap-2">
          <h2 id="links" className="text-2xl font-bold">
            Links
          </h2>
          <ul className="flex flex-col">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-base text-link underline decoration-brand/70 underline-offset-4 transition-colors hover:text-white hover:decoration-brand md:text-lg"
                >
                  {link.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Separator />

      <nav aria-label="More projects" className="grid gap-4 sm:grid-cols-2">
        {previous && <AdjacentLink project={previous} direction="previous" />}
        {next && <AdjacentLink project={next} direction="next" />}
      </nav>
    </article>
  )
}

function AdjacentLink({
  project,
  direction,
}: {
  project: Project
  direction: "previous" | "next"
}) {
  const isNext = direction === "next"

  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch={true}
      className={cn(
        "group flex min-h-11 flex-col gap-1 rounded-md",
        isNext ? "sm:col-start-2 sm:items-end sm:text-right" : "sm:col-start-1"
      )}
    >
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        {!isNext && <ArrowLeft className="size-4" aria-hidden="true" />}
        {isNext ? "Next project" : "Previous project"}
        {isNext && <ArrowRight className="size-4" aria-hidden="true" />}
      </span>
      <span className="text-base font-bold transition-colors group-hover:text-link md:text-lg">
        {project.title}
      </span>
      <LinkPending />
    </Link>
  )
}
