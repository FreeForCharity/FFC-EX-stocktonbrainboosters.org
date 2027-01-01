import React from 'react'
import { render, screen } from '@testing-library/react'
import CharityPrograms from '../../../src/components/home-page/Charity-Programs'
import { siteConfig } from '@/lib/site.config'
import { asCharitySite, restoreSiteConfig } from '../../helpers/site-identity'

describe('Charity-Programs', () => {
  beforeEach(asCharitySite)
  afterEach(restoreSiteConfig)

  it('renders the three most recent fundraising cards by postOrder', () => {
    const { container } = render(<CharityPrograms />)

    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(
      screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    ).toEqual(['Dine with Purpose', 'Placeholder Title One', 'Placeholder Title Two'])
    expect(container.querySelector('#programs ul')).toHaveClass('grid', 'md:grid-cols-3')
  })

  it('renders Donate buttons above the cards on the left and below the third card on the right', () => {
    const { container } = render(<CharityPrograms />)
    const cards = container.querySelector('#programs ul')
    const donateButtons = screen.getAllByRole('link', { name: 'Donate' })

    expect(donateButtons).toHaveLength(2)
    donateButtons.forEach((button) => {
      expect(button).toHaveAttribute('href', siteConfig.donationUrl)
      expect(button).toHaveAttribute('target', '_blank')
      expect(button).toHaveAttribute('rel', 'noopener noreferrer')
      expect(button).toHaveClass('inline-flex', 'w-fit')
    })

    expect(cards?.previousElementSibling?.querySelector('a')).toBe(donateButtons[0])
    expect(cards?.nextElementSibling?.querySelector('a')).toBe(donateButtons[1])
    expect(cards?.nextElementSibling?.querySelector('div')).toHaveClass('md:col-start-3')
  })
})
