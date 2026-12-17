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
})
