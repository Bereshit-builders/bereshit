import React, { useState, useEffect } from 'react'
import { useLang } from '../context/LanguageContext'

/*
  CINEMATIC BRAND INTRO — 6 seconds total
  Phase "enter"  0 → 2s  : logo fades in
  Phase "hold"   2 → 4.5s : hold with glow
  Phase "exit"   4.5 → 6s : fade out → site appears
*/
export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState('enter')
  const { isRTL } = useLang()

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 2000)
    const t2 = setTimeout(() => setPhase('exit'), 4500)
    const t3 = setTimeout(() => onComplete(), 6000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const opacity = phase === 'enter' ? 0 : phase === 'hold' ? 1 : 0
  const scale   = phase === 'exit'  ? 0.94 : 1

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#f9f8f5',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>

      {/* Ambient orb */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60vw', height: '60vw', maxWidth: 700, maxHeight: 700,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(62,107,78,0.12) 0%, rgba(125,173,137,0.06) 40%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Sweep line */}
      {phase === 'enter' && (
        <div style={{
          position: 'absolute', top: 0, left: '-100%', width: '100%', height: '100%',
          background: 'linear-gradient(to right, transparent 0%, rgba(62,107,78,0.04) 50%, transparent 100%)',
          animation: 'plSweep 1.2s cubic-bezier(0.4,0,0.55,1) 0.1s 1 forwards',
        }} />
      )}

      {/* Logo */}
      <img
        src={isRTL ? '/logo.png' : '/logo-en.png'}
        alt="Bereshit"
        style={{
          position: 'relative', zIndex: 1,
          height: isRTL ? 'clamp(190px, 25vw, 340px)' : 'auto',
          width: isRTL ? 'auto' : 'clamp(380px, 52vw, 680px)',
          display: 'block',
          userSelect: 'none',
          pointerEvents: 'none',
          filter: 'none',
          borderRadius: isRTL ? 0 : 12,
          opacity,
          transform: `scale(${scale})`,
          transition: phase === 'enter'
            ? 'opacity 1.4s cubic-bezier(0.22,1,0.36,1), transform 1.4s cubic-bezier(0.22,1,0.36,1)'
            : 'opacity 1.5s ease, transform 1.5s ease',
        }}
      />

      <style>{`
        @keyframes plSweep {
          from { transform: translateX(0); }
          to   { transform: translateX(200%); }
        }
      `}</style>
    </div>
  )
}
