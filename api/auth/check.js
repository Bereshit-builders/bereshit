import { requireAuth } from '../lib/auth.js'

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')
  if (req.method !== 'GET') return res.status(405).json({ ok: false })

  const ok = await requireAuth(req, res)
  if (!ok) return // requireAuth already sent the 401
  return res.status(200).json({ ok: true })
}
