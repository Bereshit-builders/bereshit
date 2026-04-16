import { projects as defaultProjects } from './projects'

const KEY = 'bereshit_data'
const IS_PROD = import.meta.env.PROD

// ── Default data ─────────────────────────────────────────────────
const defaultAbout = {
  // Hebrew content
  quote: '"כל פרויקט הוא הזדמנות לבנות משהו שיעמוד לדורות."',
  paragraphs: [
    'החברה פועלת בתחום היזום והבנייה, תוך הקפדה על סטנדרטים גבוהים של איכות, מקצועיות ודיוק בכל שלבי הפרויקט.',
    'מאחורי פעילות החברה עומד ניסיון מצטבר רחב בענף הבנייה, הכולל הובלה וניהול של פרויקטים מורכבים בהיקפים גדולים, לצד היכרות מעמיקה עם מערכות בנייה מתקדמות, תהליכי תכנון וביצוע, ועבודה מול גורמים מקצועיים ורשויות.',
    'החברה מתמחה בביצוע פרויקטים הכוללים שילוב מערכות מורכבות, תכנון הנדסי מוקפד ופתרונות ביצוע מתקדמים, תוך הקפדה על בטיחות, איכות וניהול מדויק של כל שלבי הפרויקט. לאורך השנים נצבר ניסיון בעבודה על פרויקטים מגוונים, הכוללים מבני מגורים, מסחר ותשתיות, ברמות מורכבות גבוהות.',
    'פעילות החברה מתבססת על תשתית מקצועית מלאה, הכוללת רישיונות והסמכות רלוונטיות בענף הבנייה, המבטיחים עמידה בתקנים המחמירים ביותר ויכולת ביצוע ברמה הגבוהה ביותר.',
    'אנו מאמינים כי הצלחת פרויקט נמדדת לא רק בתוצאה הסופית, אלא גם בדרך – ולכן שמים דגש על שקיפות מלאה, ליווי אישי, תיאום מדויק בין כלל הגורמים ותשומת לב לפרטים הקטנים ביותר.',
    'החברה מחויבת להעניק לכל לקוח פתרון מקצועי, אמין ומוקפד, תוך שמירה על סטנדרט ביצוע גבוה ותוצאה איכותית ועמידה לאורך זמן.',
  ],
  // English content
  quote_en: '"Every project is an opportunity to build something that stands for generations."',
  paragraphs_en: [
    'The company operates in real estate development and construction, maintaining the highest standards of quality, professionalism, and precision at every stage of each project.',
    'Behind the company\'s activity stands extensive accumulated experience in the construction industry, including leading and managing complex large-scale projects, alongside deep familiarity with advanced building systems, planning and execution processes, and collaboration with professional parties and authorities.',
    'The company specializes in executing projects that integrate complex systems, meticulous engineering design, and advanced construction solutions — all while ensuring safety, quality, and precise management of every project stage. Over the years, experience has been gained across diverse projects including residential, commercial, and infrastructure developments at high complexity levels.',
    'The company\'s operations are based on a complete professional infrastructure, including relevant licenses and certifications in the construction industry, ensuring compliance with the strictest standards and the ability to perform at the highest level.',
    'We believe that the success of a project is measured not only by the final result, but also by the process — which is why we emphasize full transparency, personal guidance, precise coordination among all parties, and attention to the smallest details.',
    'The company is committed to providing every client with a professional, reliable, and meticulous solution, while maintaining a high standard of execution and a quality result that endures over time.',
  ],
}

// ── Official default media — never change these ───────────────────
const defaultMedia = {
  heroVideoUrl:    'https://youtu.be/19Pz3_9RUWE',
  heroVideoUrl_en: '',
  musicUrl:        'https://youtu.be/ZQe9Bf-4g2w',
}

const defaultSocial = {
  tiktok:    { url: '', visible: false },
  instagram: { url: '', visible: false },
  facebook:  { url: '', visible: false },
}

const defaults = {
  contacts: {
    phones:   [{ id: '1', value: '050-000-0000', desc: 'משרד', desc_en: 'Office' }],
    emails:   [{ id: '1', value: 'info@bereshit.co.il', desc: 'כללי', desc_en: 'General' }],
    whatsapp: [{ id: '1', value: '972500000000', desc: 'WhatsApp ראשי', desc_en: 'Main WhatsApp' }],
    address:  'תל אביב, ישראל',
    address_en: 'Tel Aviv, Israel',
    active: { whatsapp: '1', email: '1', phone: '1' },
  },
  projects: defaultProjects,
  leads: [],
  about: defaultAbout,
  media: defaultMedia,
  social: defaultSocial,
}

// ── Local read / write ────────────────────────────────────────────
export function getData() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return structuredClone(defaults)
    const parsed = JSON.parse(raw)
    return {
      contacts: {
        ...defaults.contacts,
        ...parsed.contacts,
        active: { ...defaults.contacts.active, ...(parsed.contacts?.active || {}) },
      },
      projects: parsed.projects ?? defaults.projects,
      leads:    parsed.leads    ?? [],
      about:    { ...defaultAbout, ...(parsed.about ?? {}) },
      media:    { ...defaultMedia, ...(parsed.media ?? {}) },
      social:   parsed.social   ?? defaultSocial,
    }
  } catch {
    return structuredClone(defaults)
  }
}

export function setData(updater) {
  const current = getData()
  const next = typeof updater === 'function' ? updater(current) : updater
  localStorage.setItem(KEY, JSON.stringify(next))
  window.dispatchEvent(new CustomEvent('bereshit_data_change', { detail: next }))
  return next
}

// ── KV sync helpers ───────────────────────────────────────────────

/** Pull latest data from KV and update localStorage + subscribers */
export async function syncFromServer() {
  try {
    const res = await fetch('/api/data')
    if (!res.ok) return
    const { data } = await res.json()
    if (data && typeof data === 'object') {
      const merged = {
        contacts: {
          ...defaults.contacts,
          ...data.contacts,
          active: { ...defaults.contacts.active, ...(data.contacts?.active || {}) },
        },
        projects: data.projects ?? defaults.projects,
        leads:    data.leads    ?? [],
        about:    { ...defaultAbout, ...(data.about ?? {}) },
        media:    { ...defaultMedia, ...(data.media ?? {}) },
        social:   data.social   ?? defaultSocial,
      }
      localStorage.setItem(KEY, JSON.stringify(merged))
      window.dispatchEvent(new CustomEvent('bereshit_data_change', { detail: merged }))
    }
  } catch {
    // Silently fall back to localStorage (dev mode / offline)
  }
}

/** Push current data to KV (admin only — requires session cookie) */
export async function pushToServer() {
  try {
    const data = getData()
    await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ data }),
    })
  } catch {
    // Silent — localStorage is already updated
  }
}

// ── Leads ────────────────────────────────────────────────────────
export async function addLead(lead) {
  // Always store locally first
  setData(d => ({
    ...d,
    leads: [
      { id: Date.now().toString(), ...lead, date: new Date().toISOString(), read: false },
      ...d.leads,
    ],
  }))
  // Also push to server KV
  try {
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })
  } catch {}
}

export function markLeadRead(id) {
  const next = setData(d => ({
    ...d,
    leads: d.leads.map(l => l.id === id ? { ...l, read: true } : l),
  }))
  pushToServer()
  return next
}

export function deleteLead(id) {
  const next = setData(d => ({ ...d, leads: d.leads.filter(l => l.id !== id) }))
  pushToServer()
  return next
}

// ── Projects ─────────────────────────────────────────────────────
export function saveProject(project) {
  return setData(d => {
    const exists = d.projects.find(p => p.id === project.id)
    const projects = exists
      ? d.projects.map(p => p.id === project.id ? project : p)
      : [project, ...d.projects]
    return { ...d, projects }
  })
}

export function deleteProject(id) {
  return setData(d => ({ ...d, projects: d.projects.filter(p => p.id !== id) }))
}

// ── Contacts ─────────────────────────────────────────────────────
export function saveContacts(contacts) {
  return setData(d => ({ ...d, contacts }))
}

// ── About ─────────────────────────────────────────────────────────
export function saveAbout(about) {
  return setData(d => ({ ...d, about }))
}

// ── Media ─────────────────────────────────────────────────────────
export function saveMedia(media) {
  return setData(d => ({ ...d, media }))
}

// ── Social ────────────────────────────────────────────────────────
export function saveSocial(social) {
  return setData(d => ({ ...d, social }))
}

// ── YouTube URL → video ID ────────────────────────────────────────
export function ytVideoId(url) {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('?')[0]
    return u.searchParams.get('v') ||
      (u.pathname.match(/\/(embed|shorts|v)\/([^/?]+)/) || [])[2] ||
      null
  } catch {
    return null
  }
}

// ── Hook ─────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'

export function useSiteData() {
  const [data, setDataState] = useState(getData)

  useEffect(() => {
    const handler = (e) => setDataState(e.detail)
    window.addEventListener('bereshit_data_change', handler)
    const storageHandler = () => setDataState(getData())
    window.addEventListener('storage', storageHandler)
    return () => {
      window.removeEventListener('bereshit_data_change', handler)
      window.removeEventListener('storage', storageHandler)
    }
  }, [])

  return data
}

// ── Admin auth ────────────────────────────────────────────────────
// Credentials are NEVER stored here — validated server-side via /api/auth/login
// Client-side fallback (dev only) uses VITE_ADMIN_PASSWORD env var

const ADMIN_KEY   = 'bereshit_admin_session'
const LOCKOUT_KEY = 'bereshit_lockout'
const MAX_ATTEMPTS = 5
const LOCKOUT_MS   = 15 * 60 * 1000

function getLockout() {
  try { return JSON.parse(sessionStorage.getItem(LOCKOUT_KEY) || '{"attempts":0,"until":0}') }
  catch { return { attempts: 0, until: 0 } }
}
function setLockout(d) { sessionStorage.setItem(LOCKOUT_KEY, JSON.stringify(d)) }

export function getLoginState() {
  const lo = getLockout()
  const locked = lo.until > Date.now()
  return { locked, remaining: locked ? Math.ceil((lo.until - Date.now()) / 60000) : 0, attempts: lo.attempts }
}

/**
 * Server-side login via /api/auth/login (production).
 * Falls back to client-side env-var check in dev if API unreachable.
 */
export async function adminLogin(username, password) {
  // ── Try server-side first ───────────────────────────────────────
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ username, password }),
    })
    const data = await res.json()
    if (data.ok) {
      setLockout({ attempts: 0, until: 0 })
      sessionStorage.setItem(ADMIN_KEY, '1')
    }
    return data
  } catch {
    // ── Dev-only fallback (API not running) ─────────────────────
    if (IS_PROD) return { ok: false, error: 'Server error' }

    const lo = getLockout()
    if (lo.until > Date.now()) {
      return { ok: false, locked: true, remaining: Math.ceil((lo.until - Date.now()) / 60000) }
    }

    const DEV_PASS = import.meta.env.VITE_ADMIN_PASSWORD
    const DEV_USER = import.meta.env.VITE_ADMIN_USERNAME || 'admin'
    const trimU = (username || '').trim()
    const trimP = (password || '').trim()

    if (DEV_USER && DEV_PASS && trimU === DEV_USER && trimP === DEV_PASS) {
      setLockout({ attempts: 0, until: 0 })
      sessionStorage.setItem(ADMIN_KEY, '1')
      return { ok: true, dev: true }
    }

    const attempts = (lo.attempts || 0) + 1
    const until = attempts >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0
    setLockout({ attempts, until })
    return { ok: false, locked: attempts >= MAX_ATTEMPTS, remaining: until ? 15 : 0, attemptsLeft: MAX_ATTEMPTS - attempts }
  }
}

/**
 * Server-side logout — clears httpOnly cookie + local flag.
 */
export async function adminLogout() {
  sessionStorage.removeItem(ADMIN_KEY)
  try {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' })
  } catch {}
}

/**
 * Check session: server cookie check first, sessionStorage fallback for dev.
 */
export async function checkAdminSession() {
  try {
    const res = await fetch('/api/auth/check', { credentials: 'same-origin' })
    if (res.ok) return true
    // Server said invalid — clear local flag
    sessionStorage.removeItem(ADMIN_KEY)
    return false
  } catch {
    // Dev fallback: trust sessionStorage
    return sessionStorage.getItem(ADMIN_KEY) === '1'
  }
}

/** Synchronous UI guard — reads local flag (fast, no network) */
export function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_KEY) === '1'
}
