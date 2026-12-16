import Image from "next/image"

import { projects } from "@/lib/projects"
import { Button } from "@/components/ui/button"

// Temporary test page for the colors, the fonts and the project data
// (build phases 1 and 4).
// Phase 6 replaces it with Home.
export default function Page() {
  return (
    <div className="page-container flex min-h-svh flex-col gap-10 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl leading-tight font-black tracking-tight md:text-6xl">
          Petteri Pinkkilä
        </h1>
        <p className="text-xl font-bold text-brand">Full-stack Web Developer</p>
        <p className="max-w-prose text-base leading-relaxed md:text-lg">
          I build reliable, secure and well-tested web applications with Java,
          Spring Boot and React. This sentence is body text in Lato Regular,
          with <strong>bold emphasis</strong> and{" "}
          <a href="#" className="text-primary underline underline-offset-4">
            a link
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">Explore projects</Button>
          <Button size="lg" variant="outline">
            About me
          </Button>
          <Button size="lg" variant="secondary">
            Secondary
          </Button>
          <Button size="lg" variant="ghost">
            Ghost
          </Button>
        </div>
      </section>

      <section id="samples" className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">Section heading</h2>
        <h3 className="text-xl font-bold">Sub heading</h3>
        <p className="text-sm text-muted-foreground">
          Caption in zinc-400, 14 px. Äänekoski, Öljy, Åbo.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand">
            Featured
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 text-sm">
            Spring Boot
          </span>
          <code className="font-mono text-sm">pnpm build</code>
        </div>
        <div className="max-w-sm rounded-xl border border-border bg-card p-5">
          <p className="font-bold">Card on zinc-900</p>
          <p className="text-sm text-muted-foreground">
            Secondary text on a card.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">Project data</h2>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug} className="flex flex-col gap-2">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="rounded-xl border border-border"
              />
              <p className="font-bold">{project.title}</p>
              <p className="text-sm text-muted-foreground">{project.summary}</p>
              <p className="text-sm text-muted-foreground">
                {project.group} · {project.tech.slice(0, 4).join(", ")}
                {project.tech.length > 4 ? ` +${project.tech.length - 4}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
