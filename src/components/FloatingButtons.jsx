import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSiteData } from '../data/store'
import { useLang } from '../context/LanguageContext'

const A11Y_KEY = 'a11y_prefs'

const defaultPrefs = {
  fontSize: 0,
  contrast: 'none',
  grayscale: false,
  highlightLinks: false,
  readableFont: false,
  textSpacing: false,
  reduceMotion: false,
}

function loadPrefs() {
  try { return { ...defaultPrefs, ...JSON.parse(localStorage.getItem(A11Y_KEY) || '{}') } }
  catch { return { ...defaultPrefs } }
}

function applyPrefs(prefs) {
  const root = document.documentElement
  root.style.fontSize = prefs.fontSize === 0 ? '' : `${100 + prefs.fontSize * 10}%`
  root.classList.remove('a11y-high-contrast', 'a11y-inverted')
  if (prefs.contrast === 'high') root.classList.add('a11y-high-contrast')
  if (prefs.contrast === 'inverted') root.classList.add('a11y-inverted')
  root.classList.toggle('a11y-grayscale', prefs.grayscale)
  root.classList.toggle('a11y-highlight-links', prefs.highlightLinks)
  root.classList.toggle('a11y-readable-font', prefs.readableFont)
  root.classList.toggle('a11y-text-spacing', prefs.textSpacing)
  root.classList.toggle('a11y-reduce-motion', prefs.reduceMotion)
}

export default function FloatingButtons({ soundOn = false, onToggleSound }) {
  const [accessOpen, setAccessOpen] = useState(false)
  const [prefs, setPrefs] = useState(loadPrefs)
  const navigate = useNavigate()
  const siteData = useSiteData()
  const { t, isRTL } = useLang()
  const ta = t.accessibility
  const { contacts } = siteData
  const activeWA    = contacts.whatsapp.find(w => w.id === contacts.active.whatsapp) || contacts.whatsapp[0]
  const activeEmail = contacts.emails.find(e => e.id === contacts.active.email) || contacts.emails[0]
  const waNumber    = activeWA?.value    || '972500000000'
  const emailAddr   = activeEmail?.value || 'info@bereshit.co.il'

  useEffect(() => {
    applyPrefs(prefs)
    localStorage.setItem(A11Y_KEY, JSON.stringify(prefs))
  }, [prefs])

  const update = useCallback((patch) => setPrefs(p => ({ ...p, ...patch })), [])
  const reset = () => { setPrefs({ ...defaultPrefs }); }

  const btnStyle = (color) => ({
    width: 44, height: 44, borderRadius: '50%',
    background: color,
    border: 'none', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 18px rgba(0,0,0,0.35)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    flexShrink: 0,
  })

  const handleMouseEnter = e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.45)' }
  const handleMouseLeave = e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(0,0,0,0.35)' }

  const SectionLabel = ({ children }) => (
    <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.6rem', fontWeight: 300, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--green-lt)', opacity: 0.7, margin: '14px 0 8px' }}>{children}</p>
  )

  const ToggleBtn = ({ active, onClick, children }) => (
    <button onClick={onClick} style={{
      fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', fontWeight: active ? 500 : 300,
      color: active ? '#0b160e' : 'rgba(255,255,255,0.65)',
      background: active ? 'var(--green-lt)' : 'rgba(255,255,255,0.06)',
      border: `1px solid ${active ? 'var(--green-lt)' : 'rgba(255,255,255,0.1)'}`,
      borderRadius: 8, padding: '7px 10px', cursor: 'pointer',
      transition: 'all 0.2s ease', textAlign: 'center', lineHeight: 1.3,
    }}>{children}</button>
  )

  const accessibilityLink = isRTL ? 'לקריאת הצהרת נגישות מלאה ←' : 'Read full accessibility statement →'

  return (
    <>
      <style>{`
        .a11y-high-contrast { filter: contrast(1.6) brightness(1.1) !important; }
        .a11y-inverted { filter: invert(1) hue-rotate(180deg) !important; }
        .a11y-grayscale { filter: grayscale(1) !important; }
        .a11y-high-contrast.a11y-grayscale { filter: grayscale(1) contrast(1.6) !important; }
        .a11y-highlight-links a { outline: 2px solid #7dad89 !important; outline-offset: 2px !important; background: rgba(125,173,137,0.15) !important; border-radius: 3px !important; }
        .a11y-readable-font, .a11y-readable-font * { font-family: Arial, sans-serif !important; }
        .a11y-text-spacing, .a11y-text-spacing * { letter-spacing: 0.12em !important; word-spacing: 0.18em !important; line-height: 1.9 !important; }
        .a11y-reduce-motion *, .a11y-reduce-motion *::before, .a11y-reduce-motion *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
        @keyframes accessEnter {
          from { opacity: 0; transform: translateX(-12px) scale(0.97); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @media (max-width: 768px) {
          .floating-btns-col {
            bottom: 24px !important;
            gap: 8px !important;
          }
          .floating-btns-col a,
          .floating-btns-col button {
            width: 32px !important;
            height: 32px !important;
          }
          .floating-btns-col svg {
            width: 15px !important;
            height: 15px !important;
          }
          .access-panel {
            bottom: 24px !important;
            width: calc(100vw - 68px) !important;
            max-width: 300px !important;
            max-height: 80vh !important;
          }
        }
      `}</style>

      <div className="floating-btns-col" style={{
        position: 'fixed',
        bottom: 'clamp(200px, 30vh, 320px)',
        ...(isRTL
          ? { left: 'clamp(16px, 2vw, 28px)' }
          : { right: 'clamp(16px, 2vw, 28px)' }),
        zIndex: 8000,
        display: 'flex', flexDirection: 'column', gap: 10,
        alignItems: 'center',
      }}>
        {onToggleSound && (
          <button onClick={onToggleSound} title={soundOn ? (isRTL ? 'השתק' : 'Mute') : (isRTL ? 'הפעל סאונד' : 'Enable Sound')}
            style={{ ...btnStyle('rgba(20,40,28,0.92)'), width: 32, height: 32, border: `1px solid ${soundOn ? 'rgba(125,173,137,0.6)' : 'rgba(125,173,137,0.2)'}` }}
            onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            {soundOn ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(125,173,137,0.95)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(125,173,137,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <line x1="23" y1="9" x2="17" y2="15"/>
                <line x1="17" y1="9" x2="23" y2="15"/>
              </svg>
            )}
          </button>
        )}

        <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" title={isRTL ? 'דברו איתנו בוואטסאפ' : 'Chat with us on WhatsApp'}
          style={{ ...btnStyle('#25D366'), textDecoration: 'none' }}
          onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>

        <a href={`mailto:${emailAddr}`} title={isRTL ? 'שלחו לנו מייל' : 'Send us an email'}
          style={{ ...btnStyle('rgba(20,40,28,0.92)'), border: '1px solid rgba(125,173,137,0.35)', textDecoration: 'none' }}
          onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="rgba(125,173,137,0.95)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
          </svg>
        </a>

        <button onClick={() => setAccessOpen(v => !v)} title={ta.title}
          style={{ ...btnStyle(accessOpen ? 'var(--green-lt)' : 'rgba(20,40,28,0.92)'), border: '1px solid rgba(125,173,137,0.35)' }}
          onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill={accessOpen ? '#0b160e' : 'rgba(125,173,137,0.95)'}>
            <circle cx="12" cy="5" r="3"/>
            <path d="M12 10c-4 0-6 2-6 4v1h12v-1c0-2-2-4-6-4z"/>
            <path d="M6 17v4h2v-3h8v3h2v-4H6z"/>
          </svg>
        </button>
      </div>

      {accessOpen && (
        <div className="access-panel" style={{
          position: 'fixed',
          bottom: 'clamp(200px, 30vh, 320px)',
          ...(isRTL
            ? { left: 'calc(clamp(16px,2vw,28px) + 56px)' }
            : { right: 'calc(clamp(16px,2vw,28px) + 56px)' }),
          zIndex: 8001,
          background: 'rgba(8,16,10,0.98)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(125,173,137,0.18)',
          borderRadius: 16,
          padding: '16px 18px 18px',
          width: 270,
          maxHeight: '70vh',
          overflowY: 'auto',
          boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
          direction: isRTL ? 'rtl' : 'ltr',
          animation: 'accessEnter 0.3s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '0.88rem', color: '#fff' }}>{ta.title}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={reset} style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.65rem', background: 'none', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 6, padding: '4px 8px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>{ta.reset}</button>
              <button onClick={() => setAccessOpen(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '1rem', lineHeight: 1 }}>✕</button>
            </div>
          </div>

          <SectionLabel>{ta.fontSize}</SectionLabel>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button onClick={() => update({ fontSize: Math.max(-2, prefs.fontSize - 1) })} style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
            <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', minWidth: 36, textAlign: 'center' }}>{prefs.fontSize > 0 ? `+${prefs.fontSize}` : prefs.fontSize}</span>
            <button onClick={() => update({ fontSize: Math.min(4, prefs.fontSize + 1) })} style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
            {prefs.fontSize !== 0 && <button onClick={() => update({ fontSize: 0 })} style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.65rem', background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '4px 8px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>{ta.reset}</button>}
          </div>

          <SectionLabel>{ta.contrast}</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
            <ToggleBtn active={prefs.contrast === 'none'} onClick={() => update({ contrast: 'none' })}>{ta.contrastNorm}</ToggleBtn>
            <ToggleBtn active={prefs.contrast === 'high'} onClick={() => update({ contrast: 'high' })}>{ta.contrastHigh}</ToggleBtn>
            <ToggleBtn active={prefs.contrast === 'inverted'} onClick={() => update({ contrast: 'inverted' })}>{ta.contrastInv}</ToggleBtn>
          </div>

          <SectionLabel>{isRTL ? 'אפשרויות נוספות' : 'Additional Options'}</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <ToggleBtn active={prefs.grayscale} onClick={() => update({ grayscale: !prefs.grayscale })}>{ta.grayscale}</ToggleBtn>
            <ToggleBtn active={prefs.highlightLinks} onClick={() => update({ highlightLinks: !prefs.highlightLinks })}>{ta.highlightLinks}</ToggleBtn>
            <ToggleBtn active={prefs.readableFont} onClick={() => update({ readableFont: !prefs.readableFont })}>{ta.readableFont}</ToggleBtn>
            <ToggleBtn active={prefs.textSpacing} onClick={() => update({ textSpacing: !prefs.textSpacing })}>{ta.textSpacing}</ToggleBtn>
            <ToggleBtn active={prefs.reduceMotion} onClick={() => update({ reduceMotion: !prefs.reduceMotion })}>{ta.reduceMotion}</ToggleBtn>
          </div>

          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <button
              onClick={() => { setAccessOpen(false); navigate('/accessibility') }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', color: 'var(--green-lt)', padding: 0, textDecoration: 'none' }}
            >{accessibilityLink}</button>
          </div>
        </div>
      )}
    </>
  )
}
