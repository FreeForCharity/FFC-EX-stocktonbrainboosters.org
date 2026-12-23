import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'

const mockAnnouncements = [
  {
    date: '2026-12-17',
    postOrder: 1,
    title: 'December post one',
    description: 'December post body one',
  },
  {
    date: '2026-12-15',
    postOrder: 1,
    title: 'December post two',
    description: 'December post body two',
  },
  {
    date: '2026-12-15',
    postOrder: 2,
    title: 'December post three',
    description: 'December post body three',
  },
  {
    date: '2026-12-14',
    postOrder: 1,
    title: 'December post four',
    description: 'December post body four',
  },
  {
    date: '2026-12-10',
    postOrder: 1,
    title: 'December post five',
    description: 'December post body five',
  },
  {
    date: '2026-12-02',
    postOrder: 1,
    title: 'December post six',
    description: 'December post body six',
  },
  {
    date: '2026-11-21',
    postOrder: 1,
    title: 'November post',
    description: 'November post body',
  },
]

jest.mock('@/data/announcements', () => ({
  get announcements() {
    return mockAnnouncements
  },
}))

import AnnouncementArchive from '@/components/announcement-archive'

describe('AnnouncementArchive', () => {
  it('groups all posts by month with both month and post disclosures collapsed by default', () => {
    const { container } = render(<AnnouncementArchive />)

    expect(
      screen.getByRole('heading', { name: 'Announcement Archive', level: 1 })
    ).toBeInTheDocument()

    const december = screen.getByText('December 2026').closest('details')
    const november = screen.getByText('November 2026').closest('details')

    expect(december).not.toBeNull()
    expect(november).not.toBeNull()
    expect(december).not.toHaveAttribute('open')
    expect(november).not.toHaveAttribute('open')
    expect(december?.querySelectorAll('article')).toHaveLength(6)
    expect(november?.querySelectorAll('article')).toHaveLength(1)
    expect(container.querySelectorAll('details')).toHaveLength(9)
    container.querySelectorAll('details').forEach((details) => {
      expect(details).not.toHaveAttribute('open')
    })
  })

  it('opens a month without opening its individual posts', () => {
    const { container } = render(<AnnouncementArchive />)
    const december = screen.getByText('December 2026').closest('details')

    fireEvent.click(screen.getByText('December 2026'))

    expect(december).toHaveAttribute('open')
    const decemberPosts = december?.querySelectorAll('article details')
    expect(decemberPosts).toHaveLength(6)
    decemberPosts?.forEach((post) => {
      expect(post).not.toHaveAttribute('open')
    })
    expect(container.querySelectorAll('article')).toHaveLength(7)
  })
})
