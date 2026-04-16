import { kv } from '@vercel/kv'

const SITE_KEY        = 'bereshit:site'
const SESSION_PREFIX  = 'bereshit:session:'
const RATELIMIT_PREFIX = 'bereshit:ratelimit:'

// ── Official defaults (never change) ─────────────────────────────
const DEFAULT_MEDIA = {
  heroVideoUrl:    'https://youtu.be/19Pz3_9RUWE',
  heroVideoUrl_en: '',
  musicUrl:        'https://youtu.be/ZQe9Bf-4g2w',
}

// ── Site data ─────────────────────────────────────────────────────
export async function getSiteData() {
  try {
    const data = await kv.get(SITE_KEY)
    if (!data) return null
    if (data.media) data.media = { ...DEFAULT_MEDIA, ...data.media }
    return data
  } catch {
    return null
  }
}

export async function setSiteData(data) {
  await kv.set(SITE_KEY, data)
}

// ── Leads — stored inside bereshit:site for a single source of truth ──
export async function getLeads() {
  try {
    const data = await getSiteData()
    return data?.leads || []
  } catch {
    return []
  }
}

export async function addLeadToKv(lead) {
  // Read current site data (or empty object), prepend the new lead, write back
  const raw = await (async () => { try { return await kv.get(SITE_KEY) } catch { return null } })()
  const site = (raw && typeof raw === 'object') ? raw : {}
  const existing = Array.isArray(site.leads) ? site.leads : []
  const newLead = { id: Date.now().toString(), ...lead, date: new Date().toISOString(), read: false }
  const updated = { ...site, leads: [newLead, ...existing] }
  await kv.set(SITE_KEY, updated)
  return updated.leads
}

// ── Sessions ──────────────────────────────────────────────────────
export async function createSession(token) {
  await kv.set(`${SESSION_PREFIX}${token}`, 1, { ex: 86400 })
}

export async function validateSessionToken(token) {
  try {
    return !!(await kv.get(`${SESSION_PREFIX}${token}`))
  } catch {
    return false
  }
}

export async function destroySession(token) {
  try { await kv.del(`${SESSION_PREFIX}${token}`) } catch {}
}

// ── Rate limiting ─────────────────────────────────────────────────
export async function getRateLimit(ip) {
  try {
    return (await kv.get(`${RATELIMIT_PREFIX}${ip}`)) || { attempts: 0, until: 0 }
  } catch {
    return { attempts: 0, until: 0 }
  }
}

export async function setRateLimit(ip, data) {
  try {
    await kv.set(`${RATELIMIT_PREFIX}${ip}`, data, { ex: 3600 })
  } catch {}
}
