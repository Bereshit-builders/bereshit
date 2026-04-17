import { useEffect } from 'react'

const BASE = 'https://www.bereshit-builders.co.il'

/**
 * Imperatively manages <link rel="canonical"> and <link rel="alternate" hreflang>
 * tags in document.head for SPA routes.
 *
 * Call with:
 *   canonical  — full absolute URL for this page
 *   alternates — array of { hreflang, href } pairs (optional)
 *   title      — document.title (optional)
 *   description — meta description content (optional)
 *
 * All injected tags are removed on unmount to prevent stale tags
 * when navigating between pages.
 */
export function useSeoHead({ canonical, alternates = [], title, description } = {}) {
  useEffect(() => {
    const added = []

    // ── canonical ──────────────────────────────────────────────────
    if (canonical) {
      let el = document.querySelector('link[rel="canonical"]')
      const created = !el
      if (created) {
        el = document.createElement('link')
        el.rel = 'canonical'
        document.head.appendChild(el)
        added.push(el)
      }
      el.href = canonical
    }

    // ── hreflang alternates ────────────────────────────────────────
    // Remove any existing ones first so we don't accumulate duplicates
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove())

    alternates.forEach(({ hreflang, href }) => {
      const el = document.createElement('link')
      el.rel = 'alternate'
      el.setAttribute('hreflang', hreflang)
      el.href = href
      document.head.appendChild(el)
      added.push(el)
    })

    // ── title ──────────────────────────────────────────────────────
    if (title) document.title = title

    // ── meta description ───────────────────────────────────────────
    if (description) {
      const el = document.querySelector('meta[name="description"]')
      if (el) el.setAttribute('content', description)
    }

    return () => {
      // Remove only the tags we created (not the static ones in index.html)
      added.forEach(el => { try { el.remove() } catch {} })
    }
  }) // runs after every render — URL changes are always reflected
}

/** Standard hreflang set for the two-language homepage split */
export const HOME_ALTERNATES = [
  { hreflang: 'he-IL',    href: `${BASE}/` },
  { hreflang: 'en',       href: `${BASE}/en` },
  { hreflang: 'x-default', href: `${BASE}/` },
]
