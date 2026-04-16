import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { translations } from '../data/translations'

const LanguageContext = createContext(null)

const DETECTED_KEY = 'bereshit_lang_detected'

function hasDetected() {
  try { return !!localStorage.getItem(DETECTED_KEY) } catch { return false }
}
function markDetected() {
  try { localStorage.setItem(DETECTED_KEY, '1') } catch {}
}

/**
 * Derive language from the current pathname.
 * /en, /en/, /en/anything  → 'en'
 * everything else           → 'he'
 */
export function langFromPath(pathname) {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'he'
}

/**
 * Translate a pathname between languages.
 * /project/5 ↔ /en/project/5
 */
export function togglePathLang(pathname, targetLang) {
  if (targetLang === 'en') {
    if (pathname === '/' || pathname === '') return '/en'
    if (pathname.startsWith('/en')) return pathname      // already EN
    return '/en' + pathname
  } else {
    if (pathname === '/en' || pathname === '/en/') return '/'
    if (pathname.startsWith('/en/')) return pathname.slice(3) // strip /en
    return pathname                                           // already HE
  }
}

export function LanguageProvider({ children }) {
  const location = useLocation()
  const navigate = useNavigate()

  // Derive lang synchronously from URL — single source of truth
  const langFromUrl = langFromPath(location.pathname)
  const [lang, setLangState] = useState(langFromUrl)

  // Keep lang in sync whenever URL changes (back/forward navigation)
  useEffect(() => {
    const derived = langFromPath(location.pathname)
    if (derived !== lang) setLangState(derived)
  }, [location.pathname]) // eslint-disable-line

  // ── Geo detection — only on first-ever visit at root / ──────────────────
  // Decides whether to redirect to /en for non-Israeli visitors.
  useEffect(() => {
    if (hasDetected()) return
    if (location.pathname !== '/') return  // already on an explicit language URL

    let cancelled = false
    async function detect() {
      try {
        const res = await fetch('/api/geo', { cache: 'no-store' })
        if (!res.ok) throw new Error('geo failed')
        const { country } = await res.json()
        if (cancelled) return
        // Israel → stay at / (Hebrew); everywhere else → /en
        if (country !== 'IL') navigate('/en', { replace: true })
      } catch {
        // On failure stay on Hebrew — safe default for this Israeli business
      } finally {
        if (!cancelled) markDetected()
      }
    }
    detect()
    return () => { cancelled = true }
  }, []) // eslint-disable-line

  /**
   * Navigate to the toggled-language URL.
   * Preserves sub-paths: /project/5 ↔ /en/project/5
   */
  const toggle = () => {
    const target = lang === 'he' ? 'en' : 'he'
    markDetected()
    navigate(togglePathLang(location.pathname, target))
  }

  const setLang = (l) => {
    if (l === lang) return
    markDetected()
    navigate(togglePathLang(location.pathname, l))
  }

  const t     = translations[lang]
  const dir   = lang === 'he' ? 'rtl' : 'ltr'
  const isRTL = lang === 'he'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir  = dir
  }, [lang, dir])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t, dir, isRTL, geoReady: true }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
