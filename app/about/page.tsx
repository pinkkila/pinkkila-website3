import { ArrowUpRightIcon } from "lucide-react"

import { education, intro, skillGroups, timeline } from "@/lib/about"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({
  title: "About",
  description:
    "The background of Petteri Pinkkilä: the path from business studies and music to software development, with skills and education.",
  path: "/about",
})

// From 1024 px a section has its heading on the left and its content, at most
// 672 px wide, on the right. Below that the heading is above.
const SECTION_GRID =
  "grid gap-6 lg:grid-cols-[14rem_minmax(0,42rem)] lg:gap-x-16"

export default function AboutPage() {
  return (
    <div className="page-container flex flex-col gap-16 page-padding md:gap-20">
      <div className={SECTION_GRID}>
        <h1 className="text-3xl leading-tight font-black tracking-tight md:text-4xl">
          About
        </h1>
        <p className="text-base leading-relaxed md:text-lg">{intro}</p>
      </div>

      <Section id="my-path" title="My path">
        <ol className="ml-1.5 flex flex-col gap-10 border-l border-border">
          {timeline.map((entry) => (
            <li key={entry.years} className="relative flex flex-col gap-2 pl-7">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[5.5px] size-2.5 rounded-full bg-brand"
              />
              <p className="text-sm text-muted-foreground">{entry.years}</p>
              <h3 className="text-xl leading-tight font-bold">{entry.title}</h3>
              <p className="text-base leading-relaxed md:text-lg">
                {entry.story}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              <dt className="text-sm text-muted-foreground">{group.label}</dt>
              <dd className="text-base leading-relaxed md:text-lg">
                {group.skills.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <ul className="flex flex-col gap-10">
          {education.map((entry) => (
            <li key={entry.school} className="flex flex-col gap-2">
              <p className="text-sm text-muted-foreground">{entry.period}</p>
              <h3 className="text-xl leading-tight font-bold">
                {entry.field ? `${entry.degree}, ${entry.field}` : entry.degree}
              </h3>
              <p className="text-base leading-relaxed md:text-lg">
                {entry.school} · {entry.specialization}
              </p>
              {entry.notes && (
                <dl className="mt-2 flex flex-col gap-4">
                  {entry.notes.map((note) => (
                    <div key={note.label} className="flex flex-col gap-1">
                      <dt className="text-sm text-muted-foreground">
                        {note.label}
                      </dt>
                      <dd className="text-base leading-relaxed md:text-lg">
                        {note.href ? (
                          <a
                            href={note.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md text-primary underline underline-offset-4"
                          >
                            {note.text}
                            <ArrowUpRightIcon
                              className="ml-1.5 inline size-4"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          note.text
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {entry.links && (
                <ul className="flex flex-col">
                  {entry.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-base text-primary underline underline-offset-4 md:text-lg"
                      >
                        {link.label}
                        <ArrowUpRightIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className={SECTION_GRID}>
      <h2 id={id} className="text-2xl font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}
