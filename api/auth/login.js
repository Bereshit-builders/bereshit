import crypto from 'crypto'
import { getRateLimit, setRateLimit, createSession } from '../lib/kv.js'

const MAX_ATTEMPTS = 5
const LOCKOUT_MS   = 15 * 60 * 1000

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')

  if (req.method !== 'POST') return res.status(405).json({ ok: false })

  // ── Rate limiting by IP ────────────────────────────────────────
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
           || req.headers['x-real-ip']
           || 'unknown'

  const rl = await getRateLimit(ip)
  if (rl.until > Date.now()) {
    const remaining = Math.ceil((rl.until - Date.now()) / 60000)
    return res.status(429).json({ ok: false, locked: true, remaining })
  }

  // ── Validate credentials against env vars (NEVER hardcoded) ────
  const ADMIN_USER = process.env.ADMIN_USERNAME
  const ADMIN_PASS = process.env.ADMIN_PASSWORD

  if (!ADMIN_USER || !ADMIN_PASS) {
    return res.status(500).json({ ok: false, error: 'Server not configured' })
  }

  const { username = '', password = '' } = req.body || {}
  const trimU = username.trim()
  const trimP = password.trim()

  if (trimU === ADMIN_USER && trimP === ADMIN_PASS) {
    // Reset rate limit on success
    await setRateLimit(ip, { attempts: 0, until: 0 })

    // Create server-side session
    const token = crypto.randomBytes(32).toString('hex')
    await createSession(token)

    // Set httpOnly cookie — JS cannot access this
    res.setHeader('Set-Cookie',
      `admin_session=${token}; HttpOnly; Secure; SameSite=Strict; Max-Age=86400; Path=/`
    )
    return res.status(200).json({ ok: true })
  }

  // ── Failed attempt ─────────────────────────────────────────────
  const attempts = (rl.attempts || 0) + 1
  const until    = attempts >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0
  await setRateLimit(ip, { attempts, until })

  return res.status(401).json({
    ok: false,
    locked: attempts >= MAX_ATTEMPTS,
    remaining: until ? 15 : 0,
    attemptsLeft: MAX_ATTEMPTS - attempts,
  })
}
