import type { Theme } from '../../lib/theme'
import { SECTION_IDS } from '../../content/navigation'
import { HeroContent } from './HeroContent'
import { ThemeToggle } from './ThemeToggle'

type HeroSectionProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  return (
    <section
      id={SECTION_IDS.home}
      aria-labelledby="hero-title"
      tabIndex={-1}
      className="relative isolate min-h-[100dvh] scroll-mt-24 overflow-hidden bg-[var(--hero-gradient-base)] outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--hero-gradient-start),var(--hero-gradient-mid)_48%,var(--hero-gradient-end))]" />
        <div className="absolute left-[-12%] top-[10%] h-80 w-80 rounded-full bg-[var(--hero-glow-primary)] blur-3xl" />
        <div className="absolute bottom-[6%] right-[-8%] h-96 w-96 rounded-full bg-[var(--hero-glow-secondary)] blur-3xl" />
        <div className="absolute left-[18%] top-[18%] h-56 w-56 rounded-full bg-[var(--hero-glow-tertiary)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--hero-particle)_1.35px,transparent_0)] bg-[length:20px_20px] opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--hero-particle-soft)_0,transparent_58%),radial-gradient(circle_at_78%_62%,var(--hero-particle-soft)_0,transparent_52%),radial-gradient(circle_at_24%_72%,var(--hero-particle-soft)_0,transparent_48%)] opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,var(--hero-overlay)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] max-w-6xl flex-col px-4 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="relative z-10 flex justify-end">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="flex flex-1 items-center justify-center py-10 sm:py-16">
          <HeroContent />
        </div>
      </div>
    </section>
  )
}
