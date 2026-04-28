import { PROJECTS, PROJECT_SECTION_COPY } from '../../content/projects'
import { SECTION_IDS } from '../../content/navigation'
import { ProjectCard } from './ProjectCard'

export function ProjectSection() {
  return (
    <section
      id={SECTION_IDS.projects}
      aria-labelledby="projects-heading"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-20 outline-none sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
            {PROJECT_SECTION_COPY.eyebrow}
          </p>
          <h2
            id="projects-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-text-strong)] sm:text-4xl"
          >
            {PROJECT_SECTION_COPY.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
            {PROJECT_SECTION_COPY.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
