import React, { useRef, useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext'

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

function StepCard({ step, index, total }) {
  const [ref, v] = useInView(0.08)
  const [hovered, setHovered] = useState(false)
  const isLast = index === total - 1

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? 'none' : 'translateY(44px)',
        transition: `opacity 0.85s ${index * 100}ms ease, transform 0.85s ${index * 100}ms cubic-bezier(0.22,1,0.36,1)`,
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24, height: 20 }}>
        <div style={{
          width: 12, height: 12, borderRadius: '50%', flexShrink: 0,
          background: hovered ? 'var(--green-dk)' : 'var(--white)',
          border: `2px solid ${hovered ? 'var(--green-dk)' : 'var(--green-md)'}`,
          boxShadow: hovered ? '0 0 0 5px rgba(62,107,78,0.13), 0 0 18px rgba(62,107,78,0.25)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
          zIndex: 2,
        }} />
        {!isLast && (
          <div style={{
            flex: 1, height: 1,
            background: hovered
              ? 'linear-gradient(to left, rgba(62,107,78,0.3), var(--green-md))'
              : 'var(--sand)',
            transition: 'background 0.5s ease',
          }} />
        )}
      </div>

      <div style={{
        flex: 1,
        background: hovered ? 'var(--white)' : 'rgba(255,255,255,0.7)',
        border: `1px solid ${hovered ? 'rgba(62,107,78,0.22)' : 'rgba(17,17,17,0.06)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '32px 28px 28px',
        boxShadow: hovered
          ? '0 16px 48px rgba(22,42,31,0.1), 0 2px 8px rgba(22,42,31,0.05)'
          : '0 2px 12px rgba(0,0,0,0.04)',
        transition: 'all 0.45s cubic-bezier(0.22,1,0.36,1)',
        position: 'relative', overflow: 'visible',
      }}>
        <div style={{
          position: 'absolute', top: 0, right: 0, left: 0, height: 2,
          background: 'linear-gradient(to left, transparent, var(--green-md), transparent)',
          opacity: hovered ? 1 : 0, transition: 'opacity 0.4s ease',
        }} />

        <div style={{
          fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
          fontWeight: 300, fontSize: '3.2rem', lineHeight: 1,
          color: hovered ? 'rgba(62,107,78,0.18)' : 'rgba(17,17,17,0.07)',
          transition: 'color 0.45s ease',
          marginBottom: 12, userSelect: 'none',
        }}>{step.num}</div>

        <h3 style={{
          fontFamily: 'Playfair Display, serif', fontWeight: 500,
          fontSize: 'clamp(1rem,1.5vw,1.25rem)',
          color: hovered ? 'var(--green-dk)' : 'var(--charcoal)',
          lineHeight: 1.25, marginBottom: 12,
          transition: 'color 0.35s ease',
          letterSpacing: '-0.01em',
        }}>{step.title}</h3>

        <p style={{
          fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.96rem',
          color: 'var(--mid)', lineHeight: 1.85,
          marginBottom: hovered ? 14 : 0, transition: 'margin 0.3s ease',
        }}>{step.body}</p>
      </div>
    </div>
  )
}

export default function Process() {
  const [headerRef, headerV] = useInView(0.08)
  const { t, isRTL } = useLang()
  const tp = t.process
  const watermark = isRTL ? 'תהליך' : 'Process'

  return (
    <section id="process" style={{
      background: 'var(--cream)',
      padding: '120px clamp(24px,6vw,96px) 130px',
      position: 'relative', overflow: 'hidden',
      direction: isRTL ? 'rtl' : 'ltr',
    }}>

      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(62,107,78,0.05) 0%, transparent 65%)',
      }} />

      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translate(-50%, 0)',
        fontFamily: 'Playfair Display, serif', fontWeight: 700,
        fontSize: 'clamp(10rem,16vw,20rem)', lineHeight: 1,
        color: 'rgba(22,42,31,0.023)',
        userSelect: 'none', pointerEvents: 'none',
        whiteSpace: 'nowrap', letterSpacing: '-0.05em',
      }}>{watermark}</div>

      <div style={{ maxWidth: 1380, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div ref={headerRef} style={{
          textAlign: 'center', marginBottom: 80,
          opacity: headerV ? 1 : 0, transform: headerV ? 'none' : 'translateY(28px)',
          transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 22 }}>
            <div style={{ height: 1, width: 44, background: 'linear-gradient(to right, transparent, var(--green-md))' }} />
            <span style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.74rem', letterSpacing: '0.44em', textTransform: 'uppercase', color: 'var(--green-md)', opacity: 0.8 }}>{tp.overline}</span>
            <div style={{ height: 1, width: 44, background: 'linear-gradient(to left, transparent, var(--green-md))' }} />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontSize: 'clamp(2.4rem,4.5vw,4.4rem)', color: 'var(--charcoal)', lineHeight: 1.05, letterSpacing: '-0.025em', marginBottom: 16 }}>
            {isRTL
              ? <>{tp.title.split(' ')[0]} <em style={{ color: 'var(--green)', fontStyle: 'italic' }}>{tp.title.split(' ').slice(1).join(' ')}</em></>
              : <>Our <em style={{ color: 'var(--green)', fontStyle: 'italic' }}>Process</em></>
            }
          </h2>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '1.05rem', color: 'var(--mid)', lineHeight: 1.9 }}>
            {tp.subtitle}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 'clamp(10px,1.5vw,18px)', alignItems: 'stretch' }} className="process-grid">
          {tp.steps.map((step, i) => (
            <StepCard key={i} step={step} index={i} total={tp.steps.length} />
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, marginTop: 72 }}>
          <div style={{ width: 1, height: 44, background: 'linear-gradient(to bottom, var(--green-md), transparent)' }} />
          <button className="btn-primary" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
            <span>{tp.ctaBtn}</span>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1000px) { .process-grid { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 600px)  { .process-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
