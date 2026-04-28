export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'my-website-theme'

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(storedTheme) ? storedTheme : null
  } catch {
    return null
  }
}

export function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const documentTheme = document.documentElement.dataset.theme
    if (isTheme(documentTheme)) {
      return documentTheme
    }
  }

  if (typeof window !== 'undefined') {
    return getStoredTheme() ?? getSystemTheme()
  }

  return 'light'
}

function applyThemeToDocument(theme: Theme) {
  if (typeof document === 'undefined') {
    return
  }

  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  root.classList.toggle('dark', theme === 'dark')
}

export function initializeTheme(): Theme {
  const theme = getStoredTheme() ?? getSystemTheme()
  applyThemeToDocument(theme)
  return theme
}

export function applyTheme(theme: Theme) {
  applyThemeToDocument(theme)

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage failures and keep the active theme in memory.
  }
}

export function toggleTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark'
}
