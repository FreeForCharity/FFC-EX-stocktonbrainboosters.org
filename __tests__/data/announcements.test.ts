import { announcements } from '@/data/announcements'

describe('announcements data', () => {
  it('contains complete posts sorted newest first', () => {
    expect(announcements.length).toBeGreaterThan(0)

    for (const announcement of announcements) {
      expect(announcement.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(announcement.title.trim()).not.toBe('')
      expect(announcement.description.trim()).not.toBe('')
    }

    expect(announcements.map((announcement) => announcement.date)).toEqual(
      [...announcements].map((announcement) => announcement.date).sort((a, b) => b.localeCompare(a))
    )
  })
})
