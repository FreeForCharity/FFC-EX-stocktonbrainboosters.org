import { test, expect } from '@playwright/test'

test('Ways to Give renders Donate buttons above and below the cards', async ({ page }) => {
  await page.goto('/')

  const section = page.locator('#programs')
  const donateButtons = section.getByRole('link', { name: 'Donate', exact: true })
  await expect(donateButtons).toHaveCount(2)

  for (const donate of await donateButtons.all()) {
    await expect(donate).toHaveAttribute(
      'href',
      'https://www.zeffy.com/en-US/donation-form/fd612afb-2973-43d9-90c4-d9be3049fa8a'
    )
  }

  const cards = section.locator('ul li')
  const leftDonate = donateButtons.nth(0)
  const rightDonate = donateButtons.nth(1)
  const firstCard = cards.nth(0)
  const thirdCard = cards.nth(2)

  const [leftBox, rightBox, firstCardBox, thirdCardBox] = await Promise.all([
    leftDonate.boundingBox(),
    rightDonate.boundingBox(),
    firstCard.boundingBox(),
    thirdCard.boundingBox(),
  ])

  expect(leftBox).not.toBeNull()
  expect(rightBox).not.toBeNull()
  expect(firstCardBox).not.toBeNull()
  expect(thirdCardBox).not.toBeNull()
  expect(leftBox!.x).toBeLessThanOrEqual(firstCardBox!.x)
  expect(rightBox!.x).toBeGreaterThanOrEqual(thirdCardBox!.x)
  expect(rightBox!.y).toBeGreaterThan(thirdCardBox!.y)
})
