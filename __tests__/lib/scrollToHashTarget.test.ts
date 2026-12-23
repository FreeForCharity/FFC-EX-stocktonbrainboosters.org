import { scrollToHashTarget } from '../../src/lib/scrollToHashTarget'

// GitHub Pages serves the site under a base path, so the page's pathname and
// the link's pathname both carry that prefix, with or without a trailing slash.
describe('scrollToHashTarget under a base path', () => {
  const basePath = '/FFC-EX-stocktonbrainboosters.org'
  let scrollTo: jest.SpyInstance

  beforeEach(() => {
    document.body.innerHTML = '<section id="donate"></section>'
    const target = document.getElementById('donate') as HTMLElement
    target.getBoundingClientRect = () => ({ top: 500 }) as DOMRect
    scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })

  afterEach(() => {
    scrollTo.mockRestore()
    window.history.pushState({}, '', '/')
  })

  it.each([
    [`${basePath}/`, `${basePath}/#donate`],
    [basePath, `${basePath}/#donate`],
    [`${basePath}/`, `${basePath}#donate`],
  ])('scrolls on page %s for link %s', (page, link) => {
    window.history.pushState({}, '', page)
    scrollToHashTarget(new URL(link, window.location.origin).href)
    expect(scrollTo).toHaveBeenCalledWith({ top: 400 + window.scrollY, behavior: 'auto' })
  })

  it('does not scroll for a link to another page under the base path', () => {
    window.history.pushState({}, '', `${basePath}/`)
    scrollToHashTarget(new URL(`${basePath}/privacy-policy/#donate`, window.location.origin).href)
    expect(scrollTo).not.toHaveBeenCalled()
  })
})
