const FIXED_HEADER_OFFSET = 100

export function scrollToHashTarget(href: string): void {
  const url = new URL(href, window.location.href)
  const normalizePathname = (pathname: string) => pathname.replace(/\/$/, '') || '/'
  if (
    url.origin !== window.location.origin ||
    normalizePathname(url.pathname) !== normalizePathname(window.location.pathname)
  ) {
    return
  }

  const targetId = url.hash.slice(1)
  if (!targetId) return

  const target = document.getElementById(targetId)
  if (!target) return

  const top = target.getBoundingClientRect().top + window.scrollY - FIXED_HEADER_OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
}
