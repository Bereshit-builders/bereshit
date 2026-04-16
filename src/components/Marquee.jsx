import React from 'react'
import { useLang } from '../context/LanguageContext'

export default function Marquee() {
  const { t } = useLang()
  const items = t.marquee.items

  return (
    <div style={{
      background: '#FFFFFF',
      borderTop: '1px solid rgba(62,107,78,0.14)',
      borderBottom: '1px solid rgba(62,107,78,0.14)',
      padding: '22px 0',
      overflow: 'hidden',
      direction: 'ltr',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 120, background: 'linear-gradient(to left, #FFFFFF, transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 120, background: 'linear-gradient(to right, #FFFFFF, transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 38s linear infinite' }}>
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 500, fontSize: '0.72rem', letterSpacing: '0.36em', textTransform: 'uppercase', color: 'var(--green)', padding: '0 38px', whiteSpace: 'nowrap' }}>
              {item}
            </span>
            <span style={{ display: 'inline-block', width: 5, height: 5, borderRadius: 1, transform: 'rotate(45deg)', background: 'var(--green-lt)', opacity: 0.7, flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  )
}
