import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

export default function LegalPage({ titleKey, sectionsKey }) {
  const navigate = useNavigate()
  const { t, isRTL } = useLang()
  const tl = t.legal
  const title = tl[titleKey]?.title || ''
  const sections = tl[sectionsKey]?.sections || tl[titleKey]?.sections || []

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${title} | בראשית`
  }, [title])

  return (
    <div style={{ background: '#060e09', minHeight: '100vh', direction: isRTL ? 'rtl' : 'ltr', color: '#fff' }}>

      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '12px clamp(24px,6vw,88px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(6,14,9,0.95)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 100, padding: '7px 18px',
            color: 'rgba(255,255,255,0.5)', cursor: 'pointer',
            fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
        >{tl.back}</button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', padding: 'clamp(32px,4vw,52px) 0 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <img src={isRTL ? '/logo.png' : '/logo-en.png'} alt="Bereshit" style={{ height: isRTL ? 160 : 'auto', width: isRTL ? 'auto' : 'clamp(280px,36vw,480px)', filter: 'brightness(0) invert(1)', opacity: 0.9 }} />
      </div>

      <div style={{ maxWidth: 780, margin: '0 auto', padding: 'clamp(48px,6vw,80px) clamp(24px,6vw,48px)' }}>

        <div style={{ marginBottom: 48 }}>
          <p style={{
            fontFamily: 'Heebo, sans-serif', fontWeight: 300,
            fontSize: '0.55rem', letterSpacing: '0.4em',
            textTransform: 'uppercase', color: 'var(--green-lt)',
            opacity: 0.75, marginBottom: 12,
          }}>{tl.companyName}</p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif', fontWeight: 600,
            fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff',
            lineHeight: 1.2, letterSpacing: '-0.02em',
          }}>{title}</h1>
          <div style={{ width: 48, height: 1, background: 'var(--green-lt)', opacity: 0.4, marginTop: 20 }} />
        </div>

        {sections.map((sec, i) => (
          <div key={i} style={{ marginBottom: 40 }}>
            {sec.heading && (
              <h2 style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 600,
                fontSize: '1rem', color: 'rgba(255,255,255,0.85)',
                marginBottom: 14, letterSpacing: '0.01em',
              }}>{sec.heading}</h2>
            )}
            {sec.paragraphs?.map((p, j) => (
              <p key={j} style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 300,
                fontSize: '0.92rem', color: 'rgba(255,255,255,0.52)',
                lineHeight: 2, marginBottom: 14,
              }}>{p}</p>
            ))}
            {sec.bullets && (
              <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 14px' }}>
                {sec.bullets.map((b, k) => (
                  <li key={k} style={{
                    fontFamily: 'Heebo, sans-serif', fontWeight: 300,
                    fontSize: '0.92rem', color: 'rgba(255,255,255,0.52)',
                    lineHeight: 2,
                    paddingRight: isRTL ? 20 : 0,
                    paddingLeft: isRTL ? 0 : 20,
                    position: 'relative',
                  }}>
                    <span style={{ position: 'absolute', right: isRTL ? 0 : 'auto', left: isRTL ? 'auto' : 0, color: 'var(--green-lt)', opacity: 0.6 }}>·</span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div style={{ marginTop: 64, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)' }}>
            {tl.copyright}
          </p>
        </div>
      </div>
    </div>
  )
}
