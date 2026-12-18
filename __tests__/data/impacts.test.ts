import { impacts } from '@/data/impacts'

describe('impacts data', () => {
  it('contains complete posts sorted newest first', () => {
    expect(impacts.length).toBeGreaterThan(0)

    for (const impact of impacts) {
      expect(impact.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(impact.title.trim()).not.toBe('')
      expect(impact.description.trim()).not.toBe('')
    }

    expect(impacts.map((impact) => impact.date)).toEqual(
      [...impacts].map((impact) => impact.date).sort((a, b) => b.localeCompare(a))
    )
  })
})
