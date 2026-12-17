import React from 'react'
import { render, screen, within } from '@testing-library/react'

const mockImpacts = [
  { date: '2026-12-13', title: 'Newest update', description: 'Newest post body' },
  { date: '2026-12-10', title: 'Second update', description: 'Second post body' },
  { date: '2026-12-07', title: 'Third update', description: 'Third post body' },
  { date: '2026-12-04', title: 'Older update', description: 'Older post body' },
]

jest.mock('@/data/impacts', () => ({
  get impacts() {
    return mockImpacts
  },
}))

import Impacts from '../../../src/components/home-page/Impacts'

describe('Impacts', () => {
  it('shows all archive entries but only the three most recent posts', () => {
    render(<Impacts />)

    const archiveItems = screen.getAllByRole('listitem')
    const articleTitles = screen.getAllByRole('article').map((article) => {
      return within(article).getByRole('heading', { level: 4 }).textContent
    })
    const expectedTitles = mockImpacts.map((impact) => impact.title)

    expect(archiveItems.map((item) => item.querySelector('h4')?.textContent)).toEqual(
      expectedTitles
    )
    expect(articleTitles).toEqual(expectedTitles.slice(0, 3))
    expect(document.getElementById('impacts')).toBeInTheDocument()
  })

  it('renders each recent impact collapsed by default', () => {
    render(<Impacts />)

    const articles = screen.getAllByRole('article')

    expect(articles).toHaveLength(3)
    articles.forEach((article) => {
      expect(article.querySelector('details')).not.toHaveAttribute('open')
    })
  })

  it('shows donation and clickable contact details after each recent impact', () => {
    render(<Impacts />)

    const articles = screen.getAllByRole('article')

    expect(articles).toHaveLength(3)
    articles.forEach((article) => {
      expect(within(article).getByText('To donate or get involved:')).toBeInTheDocument()
      expect(
        within(article).getByRole('link', { name: 'StocktonBrainBoosters@gmail.com' })
      ).toHaveAttribute('href', 'mailto:StocktonBrainBoosters@gmail.com')
      expect(within(article).getByRole('link', { name: '417-809-8473' })).toHaveAttribute(
        'href',
        'tel:+14178098473'
      )
      expect(within(article).getByRole('link', { name: 'send a text' })).toHaveAttribute(
        'href',
        'sms:+14178098473'
      )
    })
  })
})
