import type { Project } from "@/lib/projects"
import { ProjectCard } from "@/components/project-card"

// A grid of project cards: one column on mobile, two from 768 px and three
// from 1024 px.
function ProjectGrid({
  projects,
  eagerCount = 0,
}: {
  projects: Project[]
  // How many of the first cards load their image at once instead of lazily.
  eagerCount?: number
}) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} eager={index < eagerCount} />
        </li>
      ))}
    </ul>
  )
}

export { ProjectGrid }
