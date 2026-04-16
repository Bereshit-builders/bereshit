/**
 * /api/geo — returns the user's country code from Vercel's edge headers.
 *
 * Vercel automatically injects `x-vercel-ip-country` on all requests.
 * This is zero-latency (no external API), production-safe, and works globally.
 *
 * Response: { country: "IL" | "US" | ... | null }
 */
export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')

  // Vercel edge header — populated automatically in production
  const country = req.headers['x-vercel-ip-country'] || null

  return res.status(200).json({ country })
}
