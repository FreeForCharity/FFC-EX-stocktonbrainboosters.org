import React from 'react'
import { render, screen } from '@testing-library/react'
import Hero from '../../../src/components/home-page/Hero'
import { siteConfig } from '@/lib/site.config'
import {
  asCharitySite,
  asSupporterSite,
  CHARITY,
  restoreSiteConfig,
} from '../../helpers/site-identity'

// These tests are about Free For Charity's own programs block. Pin the
// charity's own list (src/data/programs.ts) empty so a site that fills it in
// keeps these assertions true.
jest.mock('@/data/programs', () => ({ programs: [], configuredPrograms: [] }))
jest.mock('@/data/announcements', () => ({
  announcements: [{ date: '2026-12-31', title: 'Test announcement', description: 'Details' }],
}))

describe('Hero', () => {
  afterEach(restoreSiteConfig)

  it('renders the welcome headline with the site name', () => {
    render(<Hero />)
    // The heading mixes text with a <br/>, so the rendered DOM is two text
    // nodes inside the same <h1>; RTL collapses the whitespace between them.
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent?.replace(/\s+/g, ' ').trim()).toBe(`Welcome to ${siteConfig.name}`)
  })

  it('mounts under the #hero section landmark id', () => {
    const { container } = render(<Hero />)
    expect(container.querySelector('#hero')).not.toBeNull()
  })

  it('shows equal-width Ways to Give, Announcements, and Volunteer buttons in row order', () => {
    asSupporterSite()
    const { container } = render(<Hero />)
    const waysToGive = screen.getByRole('link', { name: 'Ways to Give' })
    const announcements = screen.getByRole('link', { name: 'Announcements' })
    const volunteer = screen.getByRole('link', { name: 'Volunteer' })
    const heroLinks = Array.from(container.querySelectorAll('#hero a'))

    expect(waysToGive).toHaveAttribute('href', '#programs')
    expect(announcements).toHaveAttribute('href', '#announcements')
    expect(volunteer).toHaveAttribute('href', '#volunteer')
    expect(screen.queryByRole('link', { name: 'Donate' })).toBeNull()
    expect(heroLinks.indexOf(waysToGive)).toBeLessThan(heroLinks.indexOf(announcements))
    expect(heroLinks.indexOf(announcements)).toBeLessThan(heroLinks.indexOf(volunteer))
    for (const button of [waysToGive, announcements, volunteer]) {
      expect(button).toHaveClass('w-[220px]')
    }
  })

  it('constrains the banner to the centered hero container width', () => {
    const { container } = render(<Hero />)
    const banner = container.querySelector('img[src*="StocktonBrainBoostersBanner.jpg"]')
    expect(banner?.parentElement).toHaveClass('max-w-[1280px]')
  })

  it("keeps the supporting organization's strapline and Ways to Give link on its own site", () => {
    asSupporterSite()
    render(<Hero />)
    expect(screen.getByText(/Connecting Students, Professionals/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ways to Give' })).toHaveAttribute('href', '#programs')
    expect(screen.queryByRole('link', { name: 'Donate' })).toBeNull()
  })

  it("welcomes visitors to a charity's own site in the charity's own words", () => {
    asCharitySite()
    const { container } = render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(CHARITY.name)
    expect(screen.getByText(CHARITY.shortDescription as string)).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/Free For Charity|Connecting Students/)
    // The Programs section does not render on a charity site, so neither may
    // the button that scrolls to it.
    expect(screen.queryByRole('link', { name: 'Ways to Give' })).toBeNull()
  })
})
