import { pageMetadata } from "@/lib/metadata"
import { getProjectsByGroup, projectGroups } from "@/lib/projects"
import { cn } from "@/lib/utils"
import { ProjectGrid } from "@/components/project-grid"

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Petteri Pinkkilä: web applications with Java, Spring Boot, React and Next.js, a CI/CD pipeline to AWS and course reports on Linux and security.",
  path: "/projects",
})

// The first row of the first group is visible at once on desktop.
const EAGER_CARD_COUNT = 3

export default function ProjectsPage() {
  return (
    <div className="page-container flex flex-col gap-12 page-padding md:gap-16">
      <h1 className="text-3xl leading-tight font-black tracking-tight md:text-4xl">
        Projects
      </h1>
      {projectGroups.map((group, groupIndex) => (
        <section
          key={group.id}
          aria-labelledby={`group-${group.id}`}
          className="flex flex-col gap-6"
        >
          {/* The first group has the same name as the page, so its heading
              is only for screen readers. */}
          <h2
            id={`group-${group.id}`}
            className={cn(groupIndex === 0 ? "sr-only" : "text-2xl font-bold")}
          >
            {group.heading}
          </h2>
          <ProjectGrid
            projects={getProjectsByGroup(group.id)}
            eagerCount={groupIndex === 0 ? EAGER_CARD_COUNT : 0}
          />
        </section>
      ))}
    </div>
  )
}
