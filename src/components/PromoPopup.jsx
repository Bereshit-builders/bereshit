import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

const STORAGE_KEY = 'cookies_accepted'

export default function PromoPopup() {
  const [visible, setVisible] = useState(false)
  const [exiting, setExiting] = useState(false)
  const navigate = useNavigate()
  const { t, isRTL } = useLang()
  const tc = t.cookies

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return
    const t = setTimeout(() => setVisible(true), 4000)
    return () => clearTimeout(t)
  }, [])

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    dismiss()
  }

  const dismiss = () => {
    setExiting(true)
    setTimeout(() => setVisible(false), 500)
  }

  if (!visible) return null

  return (
    <>
      <div style={{
        position: 'fixed',
        bottom: 'clamp(20px, 3vh, 36px)',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        width: 'clamp(300px, 92vw, 560px)',
        animation: exiting
          ? 'cookieExit 0.5s cubic-bezier(0.4,0,1,1) forwards'
          : 'cookieEnter 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
      }}>
        <div style={{
          background: 'rgba(10, 18, 13, 0.96)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(125,173,137,0.07)',
          padding: '22px 26px',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          direction: isRTL ? 'rtl' : 'ltr',
          flexWrap: 'wrap',
          position: 'relative',
        }}>

          <div style={{
            position: 'absolute', top: 0, left: '10%', right: '10%',
            height: 1,
            background: 'linear-gradient(to right, transparent, rgba(125,173,137,0.35), transparent)',
          }} />

          <div style={{ flex: 1, minWidth: 180 }}>
            <p style={{
              fontFamily: 'Heebo, sans-serif', fontWeight: 600,
              fontSize: '0.88rem', color: '#fff',
              marginBottom: 5, letterSpacing: '0.01em',
            }}>{isRTL ? 'האתר משתמש בקובצי Cookies' : 'This site uses Cookies'}</p>
            <p style={{
              fontFamily: 'Heebo, sans-serif', fontWeight: 300,
              fontSize: '0.76rem', color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.7,
            }}>{tc.text}</p>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
            <button
              onClick={() => { dismiss(); setTimeout(() => navigate('/cookies'), 520) }}
              style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 400,
                fontSize: '0.75rem', letterSpacing: '0.04em',
                color: 'rgba(255,255,255,0.38)',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 100, padding: '9px 18px',
                cursor: 'pointer', transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.38)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
            >{tc.more}</button>

            <button
              onClick={accept}
              style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 600,
                fontSize: '0.75rem', letterSpacing: '0.06em',
                color: '#0b160e',
                background: 'var(--green-lt)',
                border: 'none', borderRadius: 100,
                padding: '10px 22px', cursor: 'pointer',
                boxShadow: '0 4px 18px rgba(125,173,137,0.3)',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(255,255,255,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--green-lt)'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(125,173,137,0.3)' }}
            >{tc.accept}</button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes cookieEnter {
          from { opacity: 0; transform: translateX(-50%) translateY(18px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes cookieExit {
          from { opacity: 1; transform: translateX(-50%) translateY(0); }
          to   { opacity: 0; transform: translateX(-50%) translateY(14px); }
        }
      `}</style>
    </>
  )
}
