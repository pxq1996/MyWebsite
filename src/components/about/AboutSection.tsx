import heroPortrait from '../../assets/hero.png'
import { ABOUT_COPY } from '../../content/about'

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-20 outline-none sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur-xl sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <figure className="overflow-hidden rounded-[26px] border border-[var(--color-border)] bg-[var(--color-surface-strong)]">
            <img
              src={heroPortrait}
              alt={ABOUT_COPY.photoAlt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              {ABOUT_COPY.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-text-strong)] sm:text-4xl"
            >
              {ABOUT_COPY.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-7 inline-flex min-h-10 items-center rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-surface-strong)] px-4 py-2 text-sm font-semibold tracking-[0.12em] text-[var(--color-text-strong)]">
              {ABOUT_COPY.brandTag}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
