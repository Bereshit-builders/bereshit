import { getSiteData, setSiteData } from './lib/kv.js'
import { requireAuth } from './lib/auth.js'

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')

  // ── GET: public — serve site data from KV ─────────────────────
  if (req.method === 'GET') {
    const data = await getSiteData()
    return res.status(200).json({ ok: true, data })
  }

  // ── POST: protected — save site data to KV ────────────────────
  if (req.method === 'POST') {
    const authed = await requireAuth(req, res)
    if (!authed) return

    const { data } = req.body || {}
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ ok: false, error: 'Invalid payload' })
    }

    await setSiteData(data)
    return res.status(200).json({ ok: true })
  }

  res.status(405).json({ ok: false })
}
