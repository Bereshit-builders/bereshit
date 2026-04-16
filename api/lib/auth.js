import { validateSessionToken } from './kv.js'

export function parseCookies(cookieHeader) {
  const cookies = {}
  if (!cookieHeader) return cookies
  cookieHeader.split(';').forEach(c => {
    const idx = c.indexOf('=')
    if (idx < 0) return
    const k = c.slice(0, idx).trim()
    const v = c.slice(idx + 1).trim()
    if (k) cookies[k] = v
  })
  return cookies
}

export function getSessionCookie(req) {
  const cookies = parseCookies(req.headers.cookie)
  return cookies.admin_session || null
}

export async function requireAuth(req, res) {
  const token = getSessionCookie(req)
  if (!token) {
    res.status(401).json({ ok: false, error: 'Unauthorized' })
    return false
  }
  const valid = await validateSessionToken(token)
  if (!valid) {
    res.setHeader('Set-Cookie', 'admin_session=; HttpOnly; Secure; SameSite=Strict; Max-Age=0; Path=/')
    res.status(401).json({ ok: false, error: 'Session expired' })
    return false
  }
  return true
}

export function sanitize(str, maxLen = 1000) {
  if (typeof str !== 'string') return ''
  return str.replace(/<[^>]*>/g, '').trim().slice(0, maxLen)
}
