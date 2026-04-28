import {
  THEME_STORAGE_KEY,
  applyTheme,
  getInitialTheme,
  initializeTheme,
} from './theme'
import { describe, expect, it } from 'vitest'

function mockSystemTheme(theme: 'light' | 'dark') {
  window.matchMedia = ((query: string) => ({
    matches: theme === 'dark',
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
}

describe('theme utilities', () => {
  it('initializes the document theme from stored preference before render', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    mockSystemTheme('light')

    const theme = initializeTheme()

    expect(theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')
  })

  it('falls back to the system theme when no stored preference exists', () => {
    mockSystemTheme('dark')

    expect(getInitialTheme()).toBe('dark')
  })

  it('persists manual theme changes', () => {
    applyTheme('light')

    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
