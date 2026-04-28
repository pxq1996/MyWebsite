import type { Theme } from '../../lib/theme'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextThemeLabel = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'
  const currentThemeLabel = theme === 'dark' ? '深色模式' : '浅色模式'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={nextThemeLabel}
      className="inline-flex min-h-11 items-center gap-3 self-end rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-strong)] shadow-[var(--shadow-soft)] backdrop-blur-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
      <span>{currentThemeLabel}</span>
    </button>
  )
}
