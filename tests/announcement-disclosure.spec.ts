import { test, expect } from '@playwright/test'

test('recent announcement cards start collapsed and toggle their details', async ({ page }) => {
  await page.goto('/')

  const disclosure = page.locator('#announcements article details').first()
  const summary = disclosure.locator('summary')
  const content = disclosure.locator('summary + div')
  const downArrow = summary.locator('img[src$="/Svgs/down-arrow.svg"]')
  const upArrow = summary.locator('img[src$="/Svgs/up-arrow.svg"]')

  await expect(disclosure).not.toHaveAttribute('open')
  await expect(content).toBeHidden()
  await expect(downArrow).toBeVisible()
  await expect(upArrow).toBeHidden()

  await summary.click()
  await expect(disclosure).toHaveAttribute('open', '')
  await expect(content).toBeVisible()
  await expect(downArrow).toBeHidden()
  await expect(upArrow).toBeVisible()

  await summary.click()
  await expect(disclosure).not.toHaveAttribute('open')
  await expect(content).toBeHidden()
  await expect(downArrow).toBeVisible()
  await expect(upArrow).toBeHidden()
})
