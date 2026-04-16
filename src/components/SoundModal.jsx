import React, { useState } from 'react'
import { useLang } from '../context/LanguageContext'

export default function SoundModal({ onEnable, onSkip }) {
  const [visible, setVisible] = useState(true)
  const { t } = useLang()
  const ts = t.sound

  const handleEnable = () => { setVisible(false); onEnable() }
  const handleSkip = () => { setVisible(false); setTimeout(onSkip, 400) }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      pointerEvents: 'auto',
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.45s ease',
    }}>
      <div style={{
        width: 260, height: 260,
        borderRadius: '50%',
        background: 'rgba(252,251,248,0.97)',
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        border: '1.5px solid rgba(62,107,78,0.18)',
        boxShadow: '0 0 0 14px rgba(255,255,255,0.06), 0 32px 80px rgba(0,0,0,0.4)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 10,
        transform: visible ? 'scale(1)' : 'scale(0.92)',
        transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)',
      }}>

        <div style={{
          width: 68, height: 68, borderRadius: '50%',
          background: 'rgba(62,107,78,0.07)',
          border: '1.5px solid rgba(62,107,78,0.16)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <rect x="0.5" y="7" width="3" height="10" rx="1.5" fill="rgba(62,107,78,0.7)">
              <animate attributeName="height" values="10;14;10" dur="1.1s" repeatCount="indefinite"/>
              <animate attributeName="y" values="7;5;7" dur="1.1s" repeatCount="indefinite"/>
            </rect>
            <rect x="5.5" y="4" width="3" height="16" rx="1.5" fill="rgba(62,107,78,0.85)">
              <animate attributeName="height" values="16;8;16" dur="1s" repeatCount="indefinite" begin="0.15s"/>
              <animate attributeName="y" values="4;8;4" dur="1s" repeatCount="indefinite" begin="0.15s"/>
            </rect>
            <rect x="10.5" y="6" width="3" height="12" rx="1.5" fill="rgba(62,107,78,0.75)">
              <animate attributeName="height" values="12;18;12" dur="1.3s" repeatCount="indefinite" begin="0.05s"/>
              <animate attributeName="y" values="6;3;6" dur="1.3s" repeatCount="indefinite" begin="0.05s"/>
            </rect>
            <rect x="15.5" y="5" width="3" height="14" rx="1.5" fill="rgba(62,107,78,0.65)">
              <animate attributeName="height" values="14;9;14" dur="0.9s" repeatCount="indefinite" begin="0.3s"/>
              <animate attributeName="y" values="5;7.5;5" dur="0.9s" repeatCount="indefinite" begin="0.3s"/>
            </rect>
            <rect x="20.5" y="8" width="3" height="8" rx="1.5" fill="rgba(62,107,78,0.5)">
              <animate attributeName="height" values="8;13;8" dur="1.2s" repeatCount="indefinite" begin="0.2s"/>
              <animate attributeName="y" values="8;5.5;8" dur="1.2s" repeatCount="indefinite" begin="0.2s"/>
            </rect>
          </svg>
        </div>

        <p style={{
          fontFamily: 'Playfair Display, serif', fontWeight: 400,
          fontSize: '0.88rem', color: 'var(--green-dk)',
          textAlign: 'center', lineHeight: 1.4,
        }}>{ts.title}</p>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, width: 170 }}>
          <button onClick={handleEnable} style={{
            width: '100%', padding: '10px 0',
            background: 'var(--green-dk)', border: 'none', borderRadius: 100,
            fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', fontWeight: 500,
            color: '#fff', cursor: 'pointer', letterSpacing: '0.04em',
            transition: 'background 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--green-md)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--green-dk)'}
          >{ts.enable}</button>
          <button onClick={handleSkip} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', fontWeight: 300,
            color: 'var(--mid)', textDecoration: 'underline', textUnderlineOffset: '3px',
            padding: '2px 0',
          }}>{ts.skip}</button>
        </div>
      </div>
    </div>
  )
}
