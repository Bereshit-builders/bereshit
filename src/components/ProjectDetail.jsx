import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getData } from '../data/store'
import { useLang } from '../context/LanguageContext'

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, isRTL } = useLang()
  const tp = t.projectDetail
  const projects = getData().projects
  const [activeImg, setActiveImg] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const rawProject = projects.find(p => p.id === id)
  // Build language-resolved project view
  const project = rawProject ? {
    ...rawProject,
    title:       isRTL ? rawProject.title       : (rawProject.title_en       || rawProject.title),
    type:        isRTL ? rawProject.type        : (rawProject.type_en        || rawProject.type),
    location:    isRTL ? rawProject.location    : (rawProject.location_en    || rawProject.location),
    status:      isRTL ? rawProject.status      : (rawProject.status_en      || rawProject.status),
    description: isRTL ? rawProject.description : (rawProject.description_en || rawProject.description),
    details: (rawProject.details || []).map(d => ({
      ...d,
      label: isRTL ? d.label : (d.label_en || d.label),
      value: isRTL ? d.value : (d.value_en || d.value),
    })),
  } : null

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setLoaded(true), 50)
  }, [id])

  if (!project) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--white)', direction: isRTL ? 'rtl' : 'ltr' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', color: 'var(--charcoal)', marginBottom: 24 }}>{tp.notFound}</p>
        <button className="btn-primary" onClick={() => navigate('/')}><span>{tp.backHome}</span></button>
      </div>
    </div>
  )

  const others = projects.filter(p => p.id !== id).slice(0, 3)

  return (
    <div style={{
      background: 'var(--white)',
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.7s ease, transform 0.7s ease',
      direction: isRTL ? 'rtl' : 'ltr',
    }}>

      <div className="pd-topbar" style={{
        position: 'fixed', top: 0, right: 0, left: 0, zIndex: 100,
        padding: '0 clamp(24px,5vw,80px)',
        height: 90,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-g)',
      }}>
        <button onClick={() => navigate('/')} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'Heebo, sans-serif', fontWeight: 300,
          fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase',
          color: 'var(--mid)', transition: 'color 0.3s ease, gap 0.3s ease',
        }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--green-dk)'; e.currentTarget.style.gap = '16px' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--mid)'; e.currentTarget.style.gap = '10px' }}
        >
          <span style={{ fontSize: '1em' }}>{isRTL ? '→' : '←'}</span>
          <span>{tp.backBtn}</span>
        </button>
        <img
          src={isRTL ? '/logo.png' : '/logo-en.png'}
          alt="Bereshit"
          style={{
            height: 'auto',
            width: isMobile
              ? (isRTL ? 'clamp(120px,32vw,160px)' : 'clamp(140px,38vw,180px)')
              : (isRTL ? 'clamp(160px,14vw,220px)' : 'clamp(240px,24vw,360px)'),
            marginLeft: (isMobile && !isRTL) ? 'auto' : (isRTL ? 0 : -10),
            marginRight: 0,
          }}
        />
      </div>

      <div className="pd-hero" style={{ position: 'relative', height: '80vh', minHeight: 500, overflow: 'hidden' }}>
        <img src={project.heroImg} alt={project.title} style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
          transform: loaded ? 'scale(1)' : 'scale(1.04)',
          transition: 'transform 1.6s cubic-bezier(0.22,1,0.36,1)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(17,17,17,0.85) 0%, rgba(17,17,17,0.3) 50%, transparent 100%)',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, right: 0, left: 0,
          padding: 'clamp(40px,6vw,80px)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ width: 28, height: 1.5, background: 'var(--green-lt)', borderRadius: 1 }} />
            <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--green-lt)' }}>{project.type} · {project.year}</p>
          </div>
          <h1 className="pd-hero-title" style={{
            fontFamily: 'Playfair Display, serif', fontWeight: 400,
            fontSize: 'clamp(2.6rem,5vw,5.5rem)', color: '#fff',
            lineHeight: 1.06, letterSpacing: '-0.02em', maxWidth: 800,
          }}>{project.title}</h1>
        </div>
      </div>

      <div className="pd-content" style={{ maxWidth: isMobile ? 'none' : 1200, margin: '0 auto', padding: isMobile ? '0 0 60px' : 'clamp(64px,8vw,100px) clamp(24px,5vw,80px)' }}>
        <div className="pd-grid" style={{ display: isMobile ? 'block' : 'grid', gridTemplateColumns: '1fr 300px', gap: 80, alignItems: 'start' }}>

          <div className="pd-sidebar" style={{ position: isMobile ? 'static' : 'sticky', top: 88, gridColumn: 2, gridRow: 1, width: '100%' }}>
            <div style={ isMobile ? {} : { background: 'var(--cream)', borderRadius: 'var(--radius-lg)', padding: '36px 32px', border: '1px solid var(--border-g)' }}>
              {!isMobile && <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--green-md)', marginBottom: 28 }}>{tp.sidebarTitle}</p>}
              <div style={ !isMobile ? {} : {
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 10,
                padding: '14px 16px',
                background: 'var(--cream)',
                borderBottom: '1px solid var(--border-g)',
              }}>
                {project.details.map((d, i) => (
                  <div key={i} style={ !isMobile ? {
                    paddingBottom: 20, marginBottom: 20,
                    borderBottom: i < project.details.length - 1 ? '1px solid var(--border-g)' : 'none',
                  } : {
                    background: '#fff', border: '1px solid var(--border-g)',
                    borderRadius: 12, padding: '12px 10px', textAlign: 'center',
                  }}>
                    <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: isMobile ? '0.5rem' : '0.62rem', fontWeight: 300, color: 'var(--light)', letterSpacing: isMobile ? '0.18em' : '0.2em', textTransform: 'uppercase', marginBottom: isMobile ? 4 : 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.label}</p>
                    <p style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontSize: isMobile ? '0.85rem' : '1.05rem', color: 'var(--charcoal)' }}>{d.value}</p>
                  </div>
                ))}
              </div>
              {!isMobile && <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
                onClick={() => { navigate('/'); setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 400) }}>
                <span>{tp.contactBtn}</span>
              </button>}
            </div>
          </div>

          <div style={{ gridColumn: 1, gridRow: 1, padding: isMobile ? '32px 20px 0' : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 28, height: 1.5, background: 'var(--green-md)', borderRadius: 1 }} />
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--green-md)' }}>{isRTL ? 'על הפרויקט' : 'About the Project'}</p>
            </div>
            <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '1.05rem', color: 'var(--mid)', lineHeight: 2, marginBottom: 48 }}>
              {project.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <div style={{ width: 28, height: 1.5, background: 'var(--green-md)', borderRadius: 1 }} />
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--green-md)' }}>{tp.gallery}</p>
            </div>

            <div className="pd-gallery-main" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 12, lineHeight: 0, boxShadow: 'var(--shadow-lg)' }}>
              <img src={project.gallery[activeImg]} alt="" style={{ width: '100%', height: 480, objectFit: 'cover', display: 'block', transition: 'opacity 0.4s ease' }} />
            </div>

            <div className="pd-thumbs" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {project.gallery.map((img, i) => (
                <div key={i} onClick={() => setActiveImg(i)} style={{
                  borderRadius: 'var(--radius)', overflow: 'hidden', lineHeight: 0,
                  cursor: 'pointer',
                  border: activeImg === i ? '2px solid var(--green-md)' : '2px solid transparent',
                  opacity: activeImg === i ? 1 : 0.6,
                  transition: 'all 0.3s ease',
                }}>
                  <img src={img} alt="" style={{ width: '100%', height: 90, objectFit: 'cover', display: 'block' }} />
                </div>
              ))}
            </div>

            <div className="pd-mobile-cta" style={{ display: 'none', marginTop: 28 }}>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => { navigate('/'); setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 400) }}>
                <span>{tp.contactBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {others.length > 0 && (
          <div className="pd-more" style={{ marginTop: 100, paddingTop: 64, borderTop: '1px solid var(--border-g)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
              <div style={{ width: 28, height: 1.5, background: 'var(--green-md)', borderRadius: 1 }} />
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--green-md)' }}>{tp.moreProjects}</p>
            </div>
            <div className="pd-more-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
              {others.map(p => (
                <div key={p.id} onClick={() => navigate(`/project/${p.id}`)} style={{
                  borderRadius: 'var(--radius-lg)', overflow: 'hidden', cursor: 'pointer',
                  position: 'relative', height: 260,
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
                >
                  <img src={p.thumb} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(17,17,17,0.8) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', bottom: 24, right: 24, left: 24 }}>
                    <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.58rem', color: 'var(--green-lt)', letterSpacing: '0.24em', textTransform: 'uppercase', marginBottom: 6 }}>{isRTL ? p.type : (p.type_en || p.type)}</p>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontSize: '1.1rem', color: '#fff' }}>{isRTL ? p.title : (p.title_en || p.title)}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .pd-topbar { padding: 0 14px !important; height: 64px !important; }
          .pd-hero { height: 55vh !important; min-height: 300px !important; padding-top: 64px !important; }
          .pd-hero > div:last-child { padding: 20px 20px 24px !important; }
          .pd-hero-title { font-size: clamp(1.8rem, 7.5vw, 2.6rem) !important; line-height: 1.12 !important; }
          .pd-gallery-main img { height: 240px !important; }
          .pd-gallery-main { border-radius: 14px !important; margin-bottom: 10px !important; }
          .pd-thumbs { grid-template-columns: repeat(4, 1fr) !important; gap: 8px !important; }
          .pd-thumbs img { height: 62px !important; }
          .pd-thumbs > div { border-radius: 8px !important; }
          .pd-mobile-cta { display: block !important; margin-top: 28px !important; }
          .pd-more { margin: 48px 20px 0 !important; padding-top: 36px !important; }
          .pd-more > div:first-child { margin-bottom: 24px !important; }
          .pd-more-grid { grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
          .pd-more-grid > div { height: 150px !important; border-radius: 12px !important; }
          .pd-more-grid > div > div:last-child { bottom: 14px !important; right: 14px !important; left: 14px !important; }
          .pd-more-grid > div > div:last-child h3 { font-size: 0.88rem !important; }
        }
      `}</style>
    </div>
  )
}
