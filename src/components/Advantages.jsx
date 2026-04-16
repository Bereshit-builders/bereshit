import React, { useRef, useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext'

const itemIcons = [
  (<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.2"/><path d="M9 14l3.5 3.5L19 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  (<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.2"/><circle cx="20" cy="10" r="4" stroke="currentColor" strokeWidth="1.2"/><path d="M4 22c0-4 2.7-6 6-6s6 2 6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><path d="M18 16c2.5 0 6 1.5 6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>),
  (<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="5" y="8" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.2"/><path d="M9 6v4M14 6v4M19 6v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><path d="M9 14h10M9 18h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>),
  (<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="15" r="9" stroke="currentColor" strokeWidth="1.2"/><path d="M14 10v5l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M11 4h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>),
  (<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 4L4 10v14h20V10L14 4z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M10 24V16h8v8" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>),
  (<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 5C9 5 5 9 5 14c0 2.4.9 4.6 2.3 6.3L6 24l3.8-1.3A9 9 0 1 0 14 5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M10 14h8M14 10v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>),
]
const itemSizes = ['large', 'small', 'small', 'large', 'small', 'small']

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

function AdvCard({ item, delay, accent = false }) {
  const [ref, v] = useInView(0.08)
  const [hovered, setHovered] = useState(false)
  const isLarge = item.size === 'large'

  return (
    <div
      ref={ref}
      className="adv-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        background: accent
          ? 'linear-gradient(135deg, rgba(125,173,137,0.18) 0%, rgba(45,82,64,0.25) 100%)'
          : hovered
            ? 'rgba(255,255,255,0.08)'
            : 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered || accent ? 'rgba(125,173,137,0.35)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 'var(--radius-xl)',
        padding: isLarge ? '52px 44px' : '40px 36px',
        paddingBottom: isLarge ? '56px' : '44px',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        overflow: 'visible',
        cursor: 'default',
        transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)',
        opacity: v ? 1 : 0,
        transform: v ? 'none' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
        boxShadow: hovered
          ? '0 24px 64px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)'
          : '0 4px 24px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.04)',
      }}
    >
      <div className="adv-glow-orb" style={{
        position: 'absolute', top: -40, right: -40,
        width: 160, height: 160, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(125,173,137,0.15) 0%, transparent 70%)',
        opacity: hovered ? 1 : 0.4,
        transition: 'opacity 0.5s ease',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isLarge ? 36 : 28, position: 'relative', zIndex: 1 }}>
        <div style={{
          width: isLarge ? 56 : 48, height: isLarge ? 56 : 48,
          borderRadius: '50%',
          background: hovered ? 'rgba(125,173,137,0.25)' : 'rgba(255,255,255,0.06)',
          border: `1px solid ${hovered ? 'rgba(125,173,137,0.5)' : 'rgba(255,255,255,0.1)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: hovered ? 'var(--green-lt)' : 'rgba(255,255,255,0.5)',
          transition: 'all 0.45s ease',
          flexShrink: 0,
        }}>
          {item.icon}
        </div>
        <span style={{
          fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
          fontWeight: 300, fontSize: isLarge ? '3.5rem' : '2.8rem',
          color: hovered ? 'rgba(125,173,137,0.5)' : 'rgba(255,255,255,0.08)',
          lineHeight: 1, transition: 'color 0.45s ease',
          userSelect: 'none',
        }}>{item.num}</span>
      </div>

      <h3 style={{
        fontFamily: 'Playfair Display, serif',
        fontWeight: 500,
        fontSize: isLarge ? 'clamp(1.3rem,2vw,1.7rem)' : 'clamp(1.05rem,1.5vw,1.25rem)',
        color: '#fff',
        lineHeight: 1.2,
        marginBottom: 14,
        letterSpacing: '-0.01em',
        position: 'relative', zIndex: 1,
      }}>{item.title}</h3>

      <p style={{
        fontFamily: 'Heebo, sans-serif', fontWeight: 300,
        fontSize: isLarge ? '1.05rem' : '0.96rem',
        color: hovered ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.45)',
        lineHeight: 2,
        transition: 'color 0.45s ease',
        position: 'relative', zIndex: 1,
        paddingBottom: 8,
      }}>{item.desc}</p>

      <div style={{
        position: 'absolute', bottom: 0, right: 0, left: 0, height: 2,
        overflow: 'hidden',
        borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
      }}>
        <div style={{
          height: '100%',
          background: `linear-gradient(to left, transparent, ${hovered ? 'rgba(125,173,137,0.8)' : 'transparent'}, transparent)`,
          transition: 'background 0.5s ease',
        }} />
      </div>
    </div>
  )
}

export default function Advantages() {
  const [headerRef, headerV] = useInView(0.12)
  const { t, isRTL } = useLang()
  const ta = t.advantages

  const items = ta.cards.map((card, i) => ({
    num: String(i + 1).padStart(2, '0'),
    title: card.title,
    desc: card.body,
    icon: itemIcons[i],
    size: itemSizes[i],
  }))

  const watermark = isRTL ? 'יתרונות' : 'Strengths'
  const quoteText = ta.quote

  return (
    <section id="advantages" style={{
      background: 'var(--green-dk)',
      padding: '120px clamp(24px,6vw,96px) 130px',
      position: 'relative', overflow: 'hidden',
      contain: 'paint',
      direction: isRTL ? 'rtl' : 'ltr',
    }}>

      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 80% 50% at 20% 20%, rgba(62,107,78,0.2) 0%, transparent 55%),
          radial-gradient(ellipse 60% 60% at 80% 80%, rgba(22,42,31,0.6) 0%, transparent 50%)
        `,
      }} />

      <div style={{
        position: 'absolute', top: '50%', right: '-2%', transform: 'translateY(-50%)',
        fontFamily: 'Playfair Display, serif', fontWeight: 700,
        fontSize: 'clamp(10rem,18vw,22rem)', lineHeight: 1,
        color: 'rgba(255,255,255,0.025)', userSelect: 'none', pointerEvents: 'none',
        letterSpacing: '-0.04em',
      }}>{watermark}</div>

      <div style={{ maxWidth: 1340, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div ref={headerRef} style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 80, flexWrap: 'wrap', gap: 32,
          opacity: headerV ? 1 : 0, transform: headerV ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
              <div style={{ width: 36, height: 1, background: 'var(--green-lt)', opacity: 0.7 }} />
              <span style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.74rem', letterSpacing: '0.46em', textTransform: 'uppercase', color: 'rgba(228,237,230,0.5)' }}>{ta.overline}</span>
            </div>
            <h2 style={{
              fontFamily: 'Playfair Display, serif', fontWeight: 400,
              fontSize: 'clamp(2.8rem,5.5vw,5rem)', color: '#fff',
              lineHeight: 0.97, letterSpacing: '-0.025em',
            }}>
              {isRTL ? (
                <>היתרונות<br /><em style={{ fontStyle: 'italic', color: 'var(--green-lt)' }}>שלנו</em></>
              ) : (
                <>Our<br /><em style={{ fontStyle: 'italic', color: 'var(--green-lt)' }}>Strengths</em></>
              )}
            </h2>
          </div>
          <p style={{
            fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
            fontSize: 'clamp(0.95rem,1.4vw,1.15rem)', color: 'rgba(255,255,255,0.35)',
            lineHeight: 1.8, maxWidth: 360, textAlign: isRTL ? 'right' : 'left',
          }}>
            {isRTL
              ? 'אנו מחויבים לסטנדרט הגבוה ביותר —\nבכל שלב, בכל פרויקט, עבור כל לקוח.'
              : 'We are committed to the highest standard —\nat every stage, for every project, for every client.'}
          </p>
        </div>

        {/* Row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr 1fr', gap: 16, marginBottom: 16 }} className="adv-row1">
          <AdvCard item={items[0]} delay={0}   accent={true} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AdvCard item={items[1]} delay={80} />
            <AdvCard item={items[2]} delay={160} />
          </div>
          <AdvCard item={items[3]} delay={120} accent={false} />
        </div>

        {/* Row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.35fr', gap: 16 }} className="adv-row2">
          <AdvCard item={items[4]} delay={0} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AdvCard item={items[5]} delay={80} />
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(125,173,137,0.2)',
              borderRadius: 'var(--radius-xl)',
              padding: '28px 32px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
              backdropFilter: 'blur(12px)',
              flex: 1,
            }}>
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                {isRTL ? 'מוכנים לדבר?' : 'Ready to talk?'}
              </p>
              <button
                className="btn-primary"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ fontSize: '0.82rem', padding: '10px 22px', whiteSpace: 'nowrap', flexShrink: 0 }}
              ><span>{ta.ctaBtn}</span></button>
            </div>
          </div>
          <div style={{
            background: 'linear-gradient(140deg, rgba(62,107,78,0.22) 0%, rgba(22,42,31,0.4) 100%)',
            border: '1px solid rgba(125,173,137,0.25)',
            borderRadius: 'var(--radius-xl)',
            padding: '52px 44px',
            backdropFilter: 'blur(20px)',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}>
            <div style={{
              position: 'absolute', top: -60, left: -60, width: 240, height: 240,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(125,173,137,0.1) 0%, transparent 65%)',
              pointerEvents: 'none',
            }} />
            <p style={{
              fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontWeight: 400,
              fontSize: 'clamp(1.9rem,3.2vw,2.8rem)', color: 'rgba(255,255,255,0.9)',
              lineHeight: 1.4,
              textAlign: 'center',
            }}>
              {quoteText}
            </p>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .adv-row1, .adv-row2 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 768px) {
          #advantages {
            padding: 64px 20px 72px !important;
            overflow: hidden !important;
          }
          #advantages h2 {
            font-size: clamp(2.2rem, 9vw, 3rem) !important;
          }
          #advantages > div[style*="position: absolute"][style*="יתרונות"],
          #advantages > div[style*="position: absolute"][style*="Strengths"] {
            display: none !important;
          }
          .adv-row1, .adv-row2 {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
            margin-bottom: 12px !important;
          }
          .adv-row1 > div:not([class]),
          .adv-row2 > div:not([class]) {
            display: contents !important;
          }
          .adv-card {
            padding: 28px 24px 32px !important;
            overflow: hidden !important;
          }
          .adv-glow-orb {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
