import { useEffect, useState } from 'react'
import { AboutSection } from './components/about/AboutSection.tsx'
import { HeroSection } from './components/hero/HeroSection.tsx'
import { SiteHeader } from './components/navigation/SiteHeader.tsx'
import { ProjectSection } from './components/projects/ProjectSection.tsx'
import { SECTION_IDS } from './content/navigation.ts'
import { applyTheme, getInitialTheme, toggleTheme, type Theme } from './lib/theme.ts'

function App() {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader />
      <HeroSection
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => toggleTheme(currentTheme))}
      />
      <AboutSection />
      <ProjectSection />
      <section
        id={SECTION_IDS.contact}
        aria-labelledby="contact-heading"
        tabIndex={-1}
        className="scroll-mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-20 outline-none sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-soft)] backdrop-blur-xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-text-strong)]"
          >
            联系我
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]">
            当前已预留联系区域锚点与内容容器，后续可以继续补充邮箱、社交链接或合作方式。
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
