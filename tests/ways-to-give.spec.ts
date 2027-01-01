import { test, expect } from '@playwright/test'
import { siteConfig } from '../src/lib/site.config'

test('Ways to Give renders a Donate button above the cards', async ({ page }) => {
  await page.goto('/')

  const section = page.locator('#programs')
  const donateButton = section.getByRole('link', { name: 'Donate', exact: true })
  await expect(donateButton).toHaveCount(1)
  await expect(donateButton).toHaveAttribute('href', siteConfig.donationUrl)

  const cards = section.locator('ul li')
  const firstCard = cards.nth(0)

  const [donateBox, firstCardBox] = await Promise.all([
    donateButton.boundingBox(),
    firstCard.boundingBox(),
  ])

  expect(donateBox).not.toBeNull()
  expect(firstCardBox).not.toBeNull()
  expect(donateBox!.x).toBeLessThanOrEqual(firstCardBox!.x)
  expect(donateBox!.y + donateBox!.height).toBeLessThanOrEqual(firstCardBox!.y)
})
