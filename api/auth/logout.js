import { destroySession } from '../lib/kv.js'
import { getSessionCookie } from '../lib/auth.js'

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')
  if (req.method !== 'POST') return res.status(405).json({ ok: false })

  const token = getSessionCookie(req)
  if (token) await destroySession(token)

  res.setHeader('Set-Cookie',
    'admin_session=; HttpOnly; Secure; SameSite=Strict; Max-Age=0; Path=/'
  )
  return res.status(200).json({ ok: true })
}
