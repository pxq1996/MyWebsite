import { HERO_COPY } from '../../content/hero'

export function HeroContent() {
  return (
    <div className="relative z-10 w-full max-w-3xl rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-elevated)] backdrop-blur-2xl sm:rounded-[32px] sm:p-10 lg:p-12">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
        {HERO_COPY.eyebrow}
      </p>
      <div className="mt-6 space-y-4">
        <h1
          id="hero-title"
          className="max-w-2xl text-4xl font-semibold tracking-tight text-[var(--color-text-strong)] sm:text-5xl lg:text-6xl"
        >
          {HERO_COPY.name}
        </h1>
        <p className="text-base font-medium text-[var(--color-accent)] sm:text-xl">
          {HERO_COPY.role}
        </p>
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-text-muted)] sm:text-lg">
          {HERO_COPY.intro}
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
        <a
          href="#projects"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-colors hover:bg-[var(--color-accent-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto"
        >
          {HERO_COPY.ctaLabel}
        </a>
        <span className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-strong)] px-5 py-3 text-center text-sm text-[var(--color-text-muted)] sm:w-auto sm:justify-start sm:text-left">
          {HERO_COPY.supportingText}
        </span>
      </div>
    </div>
  )
}
