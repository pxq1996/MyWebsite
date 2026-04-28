import { useEffect, useState, type MouseEvent } from 'react'
import { HERO_COPY } from '../../content/hero'
import { NAV_ITEMS, SECTION_IDS } from '../../content/navigation'

export function SiteHeader() {
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const syncScrollState = () => {
      setHasScrolled(window.scrollY > 24)
    }

    syncScrollState()
    window.addEventListener('scroll', syncScrollState, { passive: true })

    return () => {
      window.removeEventListener('scroll', syncScrollState)
    }
  }, [])

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute('href')

    if (!href?.startsWith('#')) {
      return
    }

    event.preventDefault()

    const target = document.querySelector<HTMLElement>(href)

    if (!target) {
      return
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    target.focus({ preventScroll: true })
    window.history.replaceState(null, '', href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-8 sm:pt-6 lg:px-12">
        <div
          data-scrolled={hasScrolled ? 'true' : 'false'}
          className={[
            'flex flex-col items-stretch gap-3 rounded-[28px] px-4 py-3 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-full sm:px-6',
            hasScrolled
              ? 'border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-elevated)] backdrop-blur-2xl'
              : 'border border-transparent bg-[var(--color-surface-strong)] shadow-none backdrop-blur-sm',
          ].join(' ')}
        >
          <a
            href={`#${SECTION_IDS.home}`}
            onClick={handleNavigation}
            className="shrink-0 text-center text-base font-semibold tracking-[0.08em] text-[var(--color-text-strong)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:text-left"
          >
            {HERO_COPY.name}
          </a>

          <nav aria-label="站点导航" className="w-full sm:w-auto">
            <ul className="grid grid-cols-3 items-center gap-2 rounded-full bg-[var(--color-surface)] p-1 text-sm font-medium text-[var(--color-text)] sm:flex sm:w-auto sm:flex-wrap sm:justify-end sm:gap-3 sm:bg-transparent sm:p-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavigation}
                    className="inline-flex min-h-10 w-full items-center justify-center rounded-full px-3 py-2 text-[13px] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-text-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto sm:text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
