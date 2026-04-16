import React, { useState, useEffect } from 'react'
import { useSiteData, ytVideoId } from '../data/store'
import { useLang } from '../context/LanguageContext'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const [videoSrc, setVideoSrc] = useState(null)
  // videoCovered: keeps a solid dark cover over the iframe while YouTube's
  // loading UI (black bg + white logo/text) would otherwise be visible.
  // True = cover is shown, false = cover is gone and video plays through.
  const [videoCovered, setVideoCovered] = useState(true)
  const { t, lang, isRTL } = useLang()
  const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  const siteData = useSiteData()

  const rawHeUrl = siteData.media?.heroVideoUrl    || ''
  const rawEnUrl = siteData.media?.heroVideoUrl_en || ''

  const videoIdHe = ytVideoId(rawHeUrl) || '19Pz3_9RUWE'
  const DEFAULT_EN_VIDEO = '6Hu0XN5GbqY'
  const hasEnVideo = rawEnUrl.trim() !== '' && ytVideoId(rawEnUrl) !== null
  const videoId = lang === 'en'
    ? (hasEnVideo ? ytVideoId(rawEnUrl) : DEFAULT_EN_VIDEO) || videoIdHe
    : videoIdHe

  const ytSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&playsinline=1&enablejsapi=0`

  // Single effect covering both initial mount and videoId changes.
  // Updates src in-place (no iframe remount) and holds the dark cover until
  // YouTube has had time to start playing — prevents black screen + white logo.
  useEffect(() => {
    setVideoSrc(ytSrc)
    setVideoCovered(true)
    const t = setTimeout(() => setVideoCovered(false), 2200)
    return () => clearTimeout(t)
  }, [videoId]) // eslint-disable-line

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" style={{ position: 'relative', background: '#0a100c', minHeight: '100dvh', overflow: 'hidden', display: 'flex', flexDirection: 'column', direction: isRTL ? 'rtl' : 'ltr' }}>

      {/* Full-bleed YouTube video — NO key prop, never remounted.
          src is updated in-place when videoId changes. YouTube may reload
          the video but won't show its black/white loading UI since the
          dark overlay + section background covers it during that window. */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.9 }}>
        <iframe
          src={videoSrc || ytSrc}
          title="Hero background video"
          allow="autoplay; encrypted-media"
          className="hero-video-iframe"
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'max(100vw, 177.78vh)',
            height: 'max(100vh, 56.25vw)',
            border: 'none',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Video loading cover — same color as section background.
          Hides YouTube's black loading screen + white logo/text artifacts
          until the video is actually playing. No logo, no branding — just dark. */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: '#0a100c',
        pointerEvents: 'none',
        opacity: videoCovered ? 1 : 0,
        transition: videoCovered ? 'none' : 'opacity 1.2s ease',
      }} />

      {/* Gradient layers */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        background: `
          linear-gradient(to top, rgba(5,12,8,0.7) 0%, rgba(5,12,8,0.2) 40%, transparent 70%, transparent 100%),
          linear-gradient(to ${isRTL ? 'right' : 'left'}, rgba(5,12,8,0.45) 0%, rgba(5,12,8,0.15) 45%, transparent 75%, transparent 100%)
        `,
      }} />

      {/* Noise grain */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        backgroundSize: '160px 160px', opacity: 0.035,
      }} />

      {/* Content anchored to bottom */}
      <div className="hero-content" style={{
        position: 'relative', zIndex: 2,
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        alignItems: 'flex-start', textAlign: isRTL ? 'right' : 'left',
        padding: 'clamp(32px,6vw,88px)',
        paddingBottom: 'clamp(80px,10vh,120px)',
        maxWidth: 1440, margin: '0 auto', width: '100%',
      }}>

        {/* Overline */}
        <div style={{
          display: 'flex', justifyContent: 'flex-start', marginBottom: 24, width: '100%',
          opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(20px)',
          transition: 'opacity 1s 0.2s ease, transform 1s 0.2s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <span style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 400, fontSize: '0.78rem', letterSpacing: '0.42em', textTransform: 'uppercase', color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,0.8)' }}>
            {t.hero.overline}
          </span>
        </div>

        {/* MEGA Headline */}
        <h1 style={{
          fontFamily: 'Playfair Display, serif', fontWeight: 400,
          fontSize: 'clamp(3.8rem,9vw,9.5rem)',
          color: '#fff', lineHeight: 0.93,
          letterSpacing: '-0.025em',
          marginBottom: 0, textAlign: isRTL ? 'right' : 'left',
          textShadow: '0 2px 20px rgba(0,0,0,0.65)',
          opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(40px)',
          transition: 'opacity 1.1s 0.35s ease, transform 1.1s 0.35s cubic-bezier(0.22,1,0.36,1)',
        }}>
          {t.hero.line1}<br />
          <span style={{ fontStyle: 'italic', color: 'transparent', WebkitTextStroke: '1.5px rgba(228,237,230,0.9)', textShadow: '0 0 40px rgba(255,255,255,0.15)' }}>{t.hero.line2}</span><br />
          <span style={{ color: 'var(--green-lt)', fontStyle: 'normal' }}>{t.hero.line3}</span>
        </h1>

        {/* Bottom row */}
        <div className="hero-bottom-row" style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          gap: 40, marginTop: 'clamp(36px,5vh,64px)', flexWrap: 'wrap', width: '100%',
          opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(24px)',
          transition: 'opacity 1s 0.65s ease, transform 1s 0.65s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <p style={{
            fontFamily: 'Heebo, sans-serif', fontWeight: 300,
            fontSize: 'clamp(1rem,1.3vw,1.15rem)', color: 'rgba(255,255,255,0.85)',
            lineHeight: 2, maxWidth: 420,
          }}>
            {t.hero.body}
          </p>

          <div className="hero-btns" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={() => go('#projects')} style={{
              fontFamily: 'Heebo, sans-serif', fontWeight: 400, fontSize: '0.88rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: '#fff', background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.18)', borderRadius: 100,
              padding: '14px 34px', cursor: 'pointer', backdropFilter: 'blur(12px)',
              transition: 'all 0.35s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)' }}
            >{t.hero.btnProjects}</button>

            <button onClick={() => go('#contact')} style={{
              fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '0.88rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: '#0b160e', background: 'var(--green-lt)',
              border: 'none', borderRadius: 100, padding: '15px 36px',
              cursor: 'pointer', boxShadow: '0 4px 28px rgba(125,173,137,0.4)',
              transition: 'all 0.35s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(255,255,255,0.35)'; e.currentTarget.style.color = '#0b160e' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--green-lt)'; e.currentTarget.style.boxShadow = '0 4px 28px rgba(125,173,137,0.4)'; e.currentTarget.style.color = '#0b160e' }}
            >{t.hero.btnContact}</button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        zIndex: 3, opacity: loaded ? 0.45 : 0, transition: 'opacity 1.2s 1.8s ease',
      }}>
        <div style={{
          width: 1, height: 52,
          background: 'linear-gradient(to bottom, transparent, rgba(228,237,230,0.7))',
          animation: 'heroPulse 2.2s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.5); transform-origin: top; }
          50%       { opacity: 1;   transform: scaleY(1);   transform-origin: top; }
        }
        @media (max-width: 768px) {
          .hero-video-iframe {
            width: 100vw !important;
            height: 56.25vw !important;
            top: 0 !important;
            left: 0 !important;
            transform: none !important;
          }
          .hero-bottom-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 20px !important;
            margin-top: 20px !important;
          }
          .hero-bottom-row p {
            font-size: 0.92rem !important;
            line-height: 1.8 !important;
            max-width: 100% !important;
          }
          .hero-btns {
            width: 100% !important;
            justify-content: flex-start !important;
          }
          .hero-btns button {
            padding: 12px 22px !important;
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </section>
  )
}
