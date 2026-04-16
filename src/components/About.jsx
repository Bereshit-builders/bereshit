import React, { useRef, useEffect, useState } from 'react'
import { useSiteData } from '../data/store'
import { useLang } from '../context/LanguageContext'

function useInView(t = 0.15) {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true) }, { threshold: t })
    if (ref.current) o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return [ref, v]
}

export default function About() {
  const [secRef, secV] = useInView(0.05)
  const siteData = useSiteData()
  const rawAbout = siteData.about
  const { t, isRTL } = useLang()

  // Pick correct language content from admin data
  const about = {
    quote:      isRTL ? rawAbout.quote      : (rawAbout.quote_en      || rawAbout.quote),
    paragraphs: isRTL ? rawAbout.paragraphs : (rawAbout.paragraphs_en?.length ? rawAbout.paragraphs_en : rawAbout.paragraphs),
  }

  return (
    <section id="about" style={{ background: 'var(--white)', overflow: 'hidden', direction: isRTL ? 'rtl' : 'ltr' }}>

      {/* Full-width image strip */}
      <div className="about-img-strip" style={{ position: 'relative', height: 'clamp(480px, 72vh, 780px)', overflow: 'hidden' }}>
        <img src="/about-hero-new.jpg" alt="Development project" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', transform: 'scale(1.04)' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(6,14,9,0.2) 0%, rgba(6,14,9,0.7) 100%), linear-gradient(to ${isRTL ? 'right' : 'left'}, rgba(6,14,9,0.9) 0%, rgba(6,14,9,0.3) 50%, transparent 100%)` }} />
        <div className="about-img-cut" style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 80, background: 'var(--white)', clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(32px,6vw,88px)', paddingBottom: 'clamp(60px,8vh,100px)', maxWidth: 1440, margin: '0 auto', width: '100%', right: 0, left: 0 }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontSize: 'clamp(4rem,9vw,10rem)', color: '#fff', lineHeight: 0.95, letterSpacing: '-0.025em', maxWidth: 700 }}>
            {isRTL ? <>המחויבות<br /><em style={{ color: 'var(--green-lt)' }}>שלנו</em></> : <><em style={{ color: 'var(--green-lt)', fontStyle: 'italic' }}>Our</em><br />Commitment</>}
          </h2>
        </div>
      </div>

      {/* Content + stats */}
      <div ref={secRef} className="about-body-section" style={{ padding: 'clamp(60px,8vw,110px) clamp(32px,6vw,88px)', maxWidth: 1440, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px,6vw,100px)', alignItems: 'start' }} className="about-content-grid">

          {/* Body text */}
          <div style={{ opacity: secV ? 1 : 0, transform: secV ? 'none' : `translateX(${isRTL ? '-' : ''}30px)`, transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)' }}>
            {about.quote && (
              <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(1.6rem,2.8vw,2.4rem)', color: 'var(--green-md)', lineHeight: 1.5, marginBottom: 36 }}>
                {about.quote}
              </p>
            )}
            {(about.paragraphs || []).map((text, i) => (
              <p key={i} style={{ fontFamily: 'Heebo, sans-serif', fontWeight: i === 0 ? 400 : 300, fontSize: i === 0 ? '1rem' : '1.02rem', color: i === 0 ? 'var(--dark)' : 'var(--mid)', lineHeight: 2, marginBottom: i === (about.paragraphs.length - 1) ? 40 : 18 }}>
                {text}
              </p>
            ))}
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                <span>{t.about.btnContact}</span>
              </button>
              <button className="btn-outline" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
                {t.about.btnProjects}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div style={{ opacity: secV ? 1 : 0, transform: secV ? 'none' : `translateX(${isRTL ? '' : '-'}30px)`, transition: 'opacity 0.9s 0.15s ease, transform 0.9s 0.15s cubic-bezier(0.22,1,0.36,1)' }}>
            {[
              { big: isRTL ? 'ניסיון' : 'Experience',    small: isRTL ? 'מצטבר רחב בענף הבנייה' : 'Deep expertise in construction & development', border: true },
              { big: isRTL ? 'מקצועיות' : 'Professionalism', small: isRTL ? 'ודיוק בכל שלב ובכל פרט' : 'Precision at every stage and every detail', border: true },
              { big: isRTL ? 'איכות' : 'Quality',        small: isRTL ? 'ביצוע ללא פשרות' : 'Execution without compromise', border: false },
            ].map((s, i) => (
              <div key={i} style={{ padding: '32px 0', borderBottom: s.border ? '1px solid var(--border-g)' : 'none', textAlign: 'center' }}>
                <p style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontStyle: 'italic', fontSize: 'clamp(1.6rem,3vw,2.4rem)', color: 'var(--green-dk)', lineHeight: 1, marginBottom: 6 }}>{s.big}</p>
                <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.96rem', color: 'var(--mid)', letterSpacing: '0.02em' }}>{s.small}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) { .about-content-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px) {
          .about-img-strip { height: clamp(320px, 55vw, 480px) !important; }
          .about-img-cut { height: 60px !important; }
          .about-body-section { padding: 48px 20px 60px !important; }
        }
      `}</style>
    </section>
  )
}
