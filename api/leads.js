import { getLeads, addLeadToKv } from './lib/kv.js'
import { requireAuth, sanitize } from './lib/auth.js'

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')

  // ── GET: admin only ────────────────────────────────────────────
  if (req.method === 'GET') {
    const authed = await requireAuth(req, res)
    if (!authed) return
    const leads = await getLeads()
    return res.status(200).json({ ok: true, leads })
  }

  // ── POST: public — add a lead from contact form ────────────────
  if (req.method === 'POST') {
    const { name, phone, email, message, type } = req.body || {}

    const lead = {
      name:    sanitize(name,    100),
      phone:   sanitize(phone,   30),
      email:   sanitize(email,   100),
      message: sanitize(message, 2000),
      type:    sanitize(type,    50),
    }

    if (!lead.name && !lead.phone && !lead.email) {
      return res.status(400).json({ ok: false, error: 'Missing contact info' })
    }

    await addLeadToKv(lead)
    return res.status(200).json({ ok: true })
  }

  res.status(405).json({ ok: false })
}
