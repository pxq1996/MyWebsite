import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { ABOUT_COPY } from './content/about'
import { PROJECTS } from './content/projects'
import { THEME_STORAGE_KEY } from './lib/theme'

describe('App', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    })
  })

  it('renders the configured hero copy and CTA target', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '枫' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: '首页' })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('link', { name: '项目' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: '联系我' })).toHaveAttribute('href', '#contact')

    expect(screen.getByRole('heading', { name: '枫' })).toBeInTheDocument()
    expect(screen.getByText('全栈开发工程师')).toBeInTheDocument()
    expect(
      screen.getByText('专注构建高性能、可维护、体验一致的产品。'),
    ).toBeInTheDocument()

    const cta = screen.getByRole('link', { name: '查看项目' })
    expect(cta).toHaveAttribute('href', '#projects')
    expect(document.getElementById('home')).not.toBeNull()
    expect(document.getElementById('about')).not.toBeNull()
    expect(document.getElementById('projects')).not.toBeNull()
    expect(document.getElementById('contact')).not.toBeNull()
    expect(screen.getByRole('heading', { name: '关于我' })).toBeInTheDocument()
    expect(screen.getByText('赋范空间')).toBeInTheDocument()
    ABOUT_COPY.paragraphs.forEach((paragraph) => {
      expect(screen.getByText(paragraph)).toBeInTheDocument()
    })
    expect(screen.getByAltText(ABOUT_COPY.photoAlt)).toHaveAttribute('loading', 'lazy')
    expect(screen.getByRole('heading', { name: '精选项目' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '联系我' })).toBeInTheDocument()
  })

  it('renders at least four project cards with screenshots, insights and github links', () => {
    render(<App />)

    expect(PROJECTS).toHaveLength(4)

    PROJECTS.forEach((project) => {
      expect(screen.getByRole('heading', { name: project.name })).toBeInTheDocument()
      expect(screen.getByText(project.insight)).toBeInTheDocument()

      const screenshot = screen.getByAltText(project.imageAlt)
      expect(screenshot).toHaveAttribute('loading', 'lazy')

      const githubLink = screen.getByRole('link', { name: `${project.name} GitHub` })
      expect(githubLink).toBeInTheDocument()
      expect(githubLink).toHaveAttribute('href', project.githubUrl)
      expect(githubLink).toHaveAttribute('target', '_blank')
      expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer')
    })

    const githubLinks = screen.getAllByRole('link', { name: /GitHub/i })
    expect(githubLinks).toHaveLength(PROJECTS.length)
  })

  it('smoothly scrolls to the target section and updates header scroll state', () => {
    render(<App />)

    const projectSection = document.getElementById('projects') as HTMLElement
    projectSection.scrollIntoView = vi.fn()

    const headerSurface = screen.getByRole('banner').firstElementChild?.firstElementChild
    expect(headerSurface).toHaveAttribute('data-scrolled', 'false')

    fireEvent.click(screen.getByRole('link', { name: '项目' }))

    expect(projectSection.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })

    Object.defineProperty(window, 'scrollY', {
      value: 96,
      writable: true,
      configurable: true,
    })
    fireEvent.scroll(window)

    expect(headerSurface).toHaveAttribute('data-scrolled', 'true')
  })

  it('ignores missing navigation targets without breaking other links', () => {
    render(<App />)

    const projectSection = document.getElementById('projects') as HTMLElement
    projectSection.scrollIntoView = vi.fn()

    document.getElementById('contact')?.remove()

    expect(() => {
      fireEvent.click(screen.getByRole('link', { name: '联系我' }))
    }).not.toThrow()

    fireEvent.click(screen.getByRole('link', { name: '项目' }))

    expect(projectSection.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })
  })

  it('restores the stored theme and lets the user toggle it', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')

    render(<App />)

    expect(document.documentElement).toHaveClass('dark')
    expect(screen.getByRole('button', { name: '切换到浅色模式' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '切换到浅色模式' }))

    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(screen.getByRole('button', { name: '切换到深色模式' })).toBeInTheDocument()
  })

  it('applies the enhanced particle background layers to the hero section', () => {
    const { container } = render(<App />)

    const heroSection = document.getElementById('home')
    expect(heroSection).not.toBeNull()

    const particleLayers = container.querySelectorAll('[class*="radial-gradient"]')
    expect(particleLayers.length).toBeGreaterThanOrEqual(2)
  })
})
