import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { PENDING_TEXT } from '@/lib/site.config'
import { asCharitySite, CHARITY, restoreSiteConfig } from '../../helpers/site-identity'

const mockImpacts = [
  { date: '2026-12-13', title: 'Newest update', description: 'Newest post body' },
  { date: '2026-12-10', title: 'Second update', description: 'Second post body' },
  { date: '2026-12-07', title: 'Third update', description: 'Third post body' },
  { date: '2026-12-04', title: 'Older update', description: 'Older post body' },
  { date: '2026-12-03', title: 'Older second update', description: 'Older second post body' },
  { date: '2026-12-02', title: 'Older third update', description: 'Older third post body' },
  { date: '2026-12-01', title: 'Beyond prior updates', description: 'Beyond prior post body' },
]

jest.mock('@/data/impacts', () => ({
  get impacts() {
    return mockImpacts
  },
}))

import Impacts from '../../../src/components/home-page/Impacts'

describe('Impacts', () => {
  afterEach(restoreSiteConfig)

  it('shows only prior posts in the archive and the three most recent posts separately', () => {
    render(<Impacts />)

    const archiveItems = screen.getAllByRole('listitem')
    const articleTitles = screen.getAllByRole('article').map((article) => {
      return within(article).getByRole('heading', { level: 4 }).textContent
    })
    const expectedTitles = mockImpacts.map((impact) => impact.title)

    expect(screen.getByRole('heading', { name: 'Prior Updates' })).toBeInTheDocument()
    expect(archiveItems.map((item) => item.querySelector('h4')?.textContent)).toEqual(
      expectedTitles.slice(3, 6)
    )
    expect(articleTitles).toEqual(expectedTitles.slice(0, 3))
    expect(screen.getByRole('link', { name: 'View all impact updates' })).toHaveAttribute(
      'href',
      '/impact-list'
    )
    expect(document.getElementById('impacts')).toBeInTheDocument()
  })

  it('lets readers open prior posts from the archive', () => {
    render(<Impacts />)

    const archiveItems = screen.getAllByRole('listitem')

    expect(archiveItems).toHaveLength(3)
    archiveItems.forEach((item, index) => {
      const prior = item.querySelector('details')
      expect(prior).not.toBeNull()
      expect(prior).not.toHaveAttribute('open')
      expect(within(item).getByText(mockImpacts[index + 3].description)).toBeInTheDocument()
    })
    expect(screen.queryByText('Beyond prior post body')).not.toBeInTheDocument()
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
    asCharitySite()
    render(<Impacts />)

    const articles = screen.getAllByRole('article')

    expect(articles).toHaveLength(3)
    articles.forEach((article) => {
      expect(within(article).getByText('To donate or get involved:')).toBeInTheDocument()
      expect(within(article).getByRole('link', { name: CHARITY.contactEmail! })).toHaveAttribute(
        'href',
        `mailto:${CHARITY.contactEmail}`
      )
      expect(within(article).getByRole('link', { name: CHARITY.phone!.display })).toHaveAttribute(
        'href',
        `tel:${CHARITY.phone!.tel}`
      )
      expect(within(article).getByRole('link', { name: 'send a text' })).toHaveAttribute(
        'href',
        `sms:${CHARITY.phone!.tel}`
      )
    })
  })

  it('shows plain-text placeholders and no contact links while email and phone are pending', () => {
    asCharitySite({
      contactEmail: '',
      phone: { display: '', tel: '' },
      pending: ['email', 'phone'],
    })
    const { container } = render(<Impacts />)

    expect(within(container).getAllByText(PENDING_TEXT)).toHaveLength(6)
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull()
    expect(container.querySelector('a[href^="tel:"]')).toBeNull()
    expect(container.querySelector('a[href^="sms:"]')).toBeNull()
  })

  it('omits empty, unpublished contact details when they are not pending', () => {
    asCharitySite({ contactEmail: '', phone: { display: '', tel: '' } })
    const { container } = render(<Impacts />)

    expect(container.querySelector('a[href^="mailto:"]')).toBeNull()
    expect(container.querySelector('a[href^="tel:"]')).toBeNull()
    expect(container.querySelector('a[href^="sms:"]')).toBeNull()
    expect(within(container).queryByText(PENDING_TEXT)).not.toBeInTheDocument()
  })
})
