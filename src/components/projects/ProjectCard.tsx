import type { ProjectItem } from '../../content/projects'

type ProjectCardProps = {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="group relative overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1.5 hover:border-[var(--color-accent)]/30 hover:shadow-[var(--shadow-elevated)]"
    >
      <div className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--project-media-bg)]">
        <img
          src={project.imageSrc}
          alt={project.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(2_6_23_/_0.16)_100%)] opacity-80" />
      </div>

      <div className="relative p-6">
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-accent),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-70" />
        <h3 className="text-xl font-semibold tracking-tight text-[var(--color-text-strong)]">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)] sm:text-[15px]">
          {project.insight}
        </p>
        <div className="mt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-strong)] px-4 py-2 text-sm font-medium text-[var(--color-text-strong)] transition-colors hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            <span>GitHub</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              {'->'}
            </span>
          </a>
        </div>
      </div>
    </article>
  )
}
