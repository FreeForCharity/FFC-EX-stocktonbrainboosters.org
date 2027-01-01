import { test, expect } from '@playwright/test'

/**
 * Header scroll behaviour, driven by IntersectionObserver instead of scroll
 * listeners: the header shrinks once the page scrolls, and the menu link for
 * the section under the header is highlighted (scroll spy).
 */

test.use({ viewport: { width: 1280, height: 800 } })

test.describe('Header scroll behaviour', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
  })

  test('shrinks after scrolling and grows back at the top', async ({ page }) => {
    const header = page.locator('header#header')
    await expect(header).toHaveClass(/h-\[80px\]/)

    // Retry the scroll: until the page hydrates, Next.js may reset it to the top.
    await expect(async () => {
      await page.evaluate(() => window.scrollTo(0, 400))
      await expect(header).toHaveClass(/h-\[55px\]/, { timeout: 1000 })
    }).toPass({ timeout: 15_000 })

    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(header).toHaveClass(/h-\[80px\]/)
  })

  test('highlights the menu link for the section under the header', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    const home = nav.getByRole('link', { name: 'Home', exact: true })
    const mission = nav.getByRole('link', { name: 'Mission', exact: true })
    const volunteer = nav.getByRole('link', { name: 'Volunteer', exact: true })

    await expect(home).toHaveClass(/text-primary/)

    const scrollToSection = (id: string) =>
      page.evaluate((sectionId) => {
        const el = document.getElementById(sectionId)
        if (!el) throw new Error(`#${sectionId} missing`)
        // Put the section top just above the 100px spy line.
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80)
      }, id)

    await expect(async () => {
      await scrollToSection('mission')
      await expect(mission).toHaveClass(/text-primary/, { timeout: 1000 })
    }).toPass({ timeout: 15_000 })
    await expect(home).not.toHaveClass(/text-primary/)

    // Screen readers are told too, not only shown a colour.
    await expect(mission).toHaveAttribute('aria-current', 'true')
    await expect(home).not.toHaveAttribute('aria-current')

    await scrollToSection('volunteer')
    await expect(volunteer).toHaveClass(/text-primary/)
    await expect(mission).not.toHaveClass(/text-primary/)
    await expect(volunteer).toHaveAttribute('aria-current', 'true')
    await expect(mission).not.toHaveAttribute('aria-current')

    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(home).toHaveClass(/text-primary/)
    await expect(volunteer).not.toHaveClass(/text-primary/)
  })

  test('keeps highlighting after moving from another page to the home page', async ({ page }) => {
    // Header links on the policy pages are client-side links back to /#section.
    await page.goto('/privacy-policy/')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    await nav.getByRole('link', { name: 'Mission', exact: true }).click()
    await expect(page).toHaveURL(/\/#mission$/)
    await expect(nav.getByRole('link', { name: 'Mission', exact: true })).toHaveClass(
      /text-primary/
    )

    await page.evaluate(() => {
      const el = document.getElementById('volunteer')
      if (!el) throw new Error('#volunteer missing')
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80)
    })
    await expect(nav.getByRole('link', { name: 'Volunteer', exact: true })).toHaveClass(
      /text-primary/
    )
  })

  test('does not render Donate links in the header or footer', async ({ page }) => {
    await expect(
      page
        .getByRole('navigation', { name: 'Primary navigation' })
        .getByRole('link', { name: 'Donate', exact: true })
    ).toHaveCount(0)
    await expect(
      page
        .getByRole('navigation', { name: 'Quick links' })
        .getByRole('link', { name: 'Donate', exact: true })
    ).toHaveCount(0)
    await expect(page.locator('#donate')).toHaveCount(0)
  })

  test('scrolls to hash targets from the header and footer', async ({ page }) => {
    const targetTop = (id: string) =>
      page.evaluate((sectionId) => {
        const target = document.getElementById(sectionId)
        if (!target) throw new Error(`#${sectionId} missing`)
        return target.getBoundingClientRect().top
      }, id)

    const headerMission = page
      .getByRole('navigation', { name: 'Primary navigation' })
      .getByRole('link', { name: 'Mission', exact: true })
    await headerMission.click()
    await expect(page).toHaveURL(/\/#mission$/)
    await expect.poll(() => targetTop('mission')).toBeLessThan(150)

    await page.evaluate(() => window.scrollTo(0, 0))
    const footerMission = page
      .getByRole('navigation', { name: 'Quick links' })
      .getByRole('link', { name: 'Mission', exact: true })
    await footerMission.click()
    await expect(page).toHaveURL(/\/#mission$/)
    await expect.poll(async () => Math.abs((await targetTop('mission')) - 100)).toBeLessThan(50)
  })

  test('marks no menu link current on a policy page', async ({ page }) => {
    await page.goto('/privacy-policy/')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    await expect(nav.getByRole('link', { name: 'Home', exact: true })).toBeVisible()
    await expect(nav.locator('[aria-current]')).toHaveCount(0)
    await expect(nav.locator('a.text-primary')).toHaveCount(0)
  })
})
