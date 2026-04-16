import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSiteData } from '../data/store'
import { useLang } from '../context/LanguageContext'

function useInView(t = 0.05) {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true) }, { threshold: t })
    if (ref.current) o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return [ref, v]
}

function ProjectCard({ project, style, delay = 0, size = 'md', viewLabel }) {
  const [hovered, setHovered] = useState(false)
  const [ref, v] = useInView(0.04)
  const navigate = useNavigate()
  const isBig = size === 'lg'

  return (
    <div
      ref={ref}
      onClick={() => navigate(`/project/${project.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        borderRadius: isBig ? 'var(--radius-xl)' : 'var(--radius-lg)',
        cursor: 'pointer',
        opacity: v ? 1 : 0,
        transform: v ? 'none' : 'translateY(40px)',
        transition: `opacity 0.9s ${delay}ms ease, transform 0.9s ${delay}ms cubic-bezier(0.22,1,0.36,1)`,
        ...style,
      }}
    >
      <img src={project.img} alt={project.title} style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover',
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
        transition: 'transform 1s cubic-bezier(0.22,1,0.36,1)',
      }} />

      <div style={{
        position: 'absolute', inset: 0,
        background: hovered
          ? 'linear-gradient(to top, rgba(5,12,8,0.95) 0%, rgba(5,12,8,0.2) 55%, transparent 100%)'
          : 'linear-gradient(to top, rgba(5,12,8,0.80) 0%, rgba(5,12,8,0.08) 55%, transparent 100%)',
        transition: 'background 0.6s ease',
      }} />

      <div style={{
        position: 'absolute', top: 20, left: 20,
        background: 'rgba(255,255,255,0.09)', backdropFilter: 'blur(14px)',
        borderRadius: 100, padding: '6px 16px',
        border: '1px solid rgba(255,255,255,0.13)',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateY(0)' : 'translateY(-8px)',
        transition: 'all 0.4s ease',
      }}>
        <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.7rem', fontWeight: 300, color: '#fff', letterSpacing: '0.24em', textTransform: 'uppercase' }}>{project.type}</span>
      </div>

      <div style={{
        position: 'absolute', bottom: 0, right: 0, left: 0,
        padding: isBig ? '40px' : '28px',
        transform: hovered ? 'translateY(0)' : 'translateY(6px)',
        transition: 'transform 0.5s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ width: hovered ? 28 : 0, height: 1, background: 'var(--green-lt)', transition: 'width 0.5s ease', borderRadius: 1 }} />
          <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.7rem', fontWeight: 200, color: 'var(--green-lt)', letterSpacing: '0.3em', textTransform: 'uppercase' }}>{project.year}</p>
        </div>
        <h3 style={{
          fontFamily: 'Playfair Display, serif', fontWeight: 400,
          fontSize: isBig ? 'clamp(1.3rem,2.2vw,2rem)' : 'clamp(1rem,1.5vw,1.3rem)',
          color: '#fff', lineHeight: 1.2,
        }}>{project.title}</h3>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, marginTop: 14,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(12px)',
          transition: 'opacity 0.4s 0.05s ease, transform 0.4s 0.05s ease',
        }}>
          <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.78rem', fontWeight: 400, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{viewLabel}</span>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" strokeLinecap="round"/></svg>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const siteData = useSiteData()
  const { t, isRTL } = useLang()
  const tp = t.projects
  const projects = siteData.projects.map(p => ({
    ...p,
    img: p.thumb || p.heroImg,
    title: isRTL ? p.title : (p.title_en || p.title),
    type:  isRTL ? p.type  : (p.type_en  || p.type),
  }))
  const [headerRef, hV] = useInView(0.15)

  return (
    <section id="projects" style={{ background: 'var(--charcoal)', overflow: 'hidden', direction: isRTL ? 'rtl' : 'ltr' }}>

      <div style={{
        padding: 'clamp(80px,10vw,130px) clamp(32px,6vw,88px) 0',
        maxWidth: 1440, margin: '0 auto',
      }}>
        <div ref={headerRef} style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 56, flexWrap: 'wrap', gap: 24,
          opacity: hV ? 1 : 0, transform: hV ? 'none' : 'translateY(24px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div style={{ width: 32, height: 1, background: 'var(--green-lt)', opacity: 0.7 }} />
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.74rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(228,237,230,0.55)' }}>{tp.overline}</p>
            </div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontSize: 'clamp(2.6rem,5vw,5rem)', color: '#fff', lineHeight: 1.0, letterSpacing: '-0.025em' }}>
              {isRTL ? (
                <>הפרויקטים<br /><em style={{ color: 'var(--green-lt)' }}>שלנו</em></>
              ) : (
                <>Selected<br /><em style={{ color: 'var(--green-lt)' }}>Works</em></>
              )}
            </h2>
          </div>
          <button
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.18)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.88rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', transition: 'all 0.35s ease', padding: '12px 24px', borderRadius: 100 }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.background = 'none' }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
            <span>{isRTL ? 'כל הפרויקטים' : 'All Projects'}</span>
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M1 4H13M13 4L10 1M13 4L10 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>

      <div style={{ padding: '0 clamp(32px,6vw,88px) clamp(80px,10vw,130px)', maxWidth: 1440, margin: '0 auto' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gridTemplateRows: '520px', gap: 14, marginBottom: 14 }} className="proj-row1">
          <ProjectCard project={projects[0]} delay={0} size="lg" style={{ gridColumn: '1', gridRow: '1' }} viewLabel={tp.viewProject} />
          <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 14 }}>
            <ProjectCard project={projects[1]} delay={80} size="sm" style={{ borderRadius: 'var(--radius-lg)' }} viewLabel={tp.viewProject} />
            <ProjectCard project={projects[2]} delay={160} size="sm" style={{ borderRadius: 'var(--radius-lg)' }} viewLabel={tp.viewProject} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: '340px', gap: 14 }} className="proj-row2">
          <ProjectCard project={projects[3] || projects[0]} delay={0}   style={{ borderRadius: 'var(--radius-lg)' }} viewLabel={tp.viewProject} />
          <ProjectCard project={projects[4] || projects[1]} delay={80}  style={{ borderRadius: 'var(--radius-lg)' }} viewLabel={tp.viewProject} />
          <div style={{
            background: 'var(--green-dk)', borderRadius: 'var(--radius-lg)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: 40, textAlign: 'center', gap: 20,
            border: '1px solid rgba(125,173,137,0.15)',
          }}>
            <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontWeight: 400, fontSize: '1.4rem', color: '#fff', lineHeight: 1.5 }}>
              {isRTL ? 'מוכנים לבנות את הפרויקט שלכם?' : 'Ready to build your next project?'}
            </p>
            <button className="btn-primary" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} style={{ fontSize: '0.72rem' }}>
              <span>{isRTL ? 'צרו קשר' : 'Get in Touch'}</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .proj-row1 { grid-template-columns: 1fr !important; grid-template-rows: auto !important; }
          .proj-row1 > *:first-child { height: 360px; }
          .proj-row1 > *:last-child { grid-template-columns: 1fr 1fr !important; grid-template-rows: 220px !important; }
          .proj-row2 { grid-template-columns: 1fr 1fr !important; grid-template-rows: auto !important; }
          .proj-row2 > * { height: 260px; }
          .proj-row2 > *:last-child { height: auto; min-height: 180px; grid-column: 1 / -1; }
        }
        @media (max-width: 560px) {
          .proj-row1 > *:first-child { height: 280px; }
          .proj-row1 > *:last-child { grid-template-columns: 1fr !important; grid-template-rows: 180px 180px !important; }
          .proj-row2 { grid-template-columns: 1fr !important; }
          .proj-row2 > * { height: 220px; }
          .proj-row2 > *:last-child { height: auto; min-height: 160px; grid-column: auto; }
        }
      `}</style>
    </section>
  )
}
