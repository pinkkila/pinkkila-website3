import { getProjectsByGroup, projectGroups } from "@/lib/projects"
import { cn } from "@/lib/utils"
import { ProjectCard } from "@/components/project-card"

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
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {getProjectsByGroup(group.id).map((project, index) => (
              <li key={project.slug}>
                <ProjectCard
                  project={project}
                  eager={groupIndex === 0 && index < EAGER_CARD_COUNT}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
