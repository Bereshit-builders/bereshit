import React, { useState, useEffect } from 'react'
import { useLang } from '../context/LanguageContext'

function SoundIcon({ on }) {
  return on ? (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path d="M2 6H5L9 3v11l-4-3H2V6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M11.5 5.5a4 4 0 010 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M13.5 3.5a7 7 0 010 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ) : (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path d="M2 6H5L9 3v11l-4-3H2V6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M12 6l3 5M15 6l-3 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  )
}

export default function Navbar({ visible, soundEnabled, onToggleSound }) {
  const { t, lang, toggle, isRTL } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { label: t.nav.home,     href: '#hero' },
    { label: t.nav.about,    href: '#about' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.process,  href: '#process' },
    { label: t.nav.contact,  href: '#contact' },
  ]

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav style={{
        position:'fixed', top:0, right:0, left:0, zIndex:100,
        height: 100,
        overflow: 'visible',
        paddingLeft: isRTL ? 'clamp(24px,5vw,100px)' : 0,
        paddingRight: isRTL ? 0 : 'clamp(24px,5vw,100px)',
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px) saturate(1.6)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(1.6)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-g)' : 'none',
        boxShadow: scrolled ? '0 1px 28px rgba(0,0,0,0.07)' : 'none',
        transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-10px)',
        direction: isRTL ? 'rtl' : 'ltr',
      }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:'100%', position:'relative' }}>

          {/* Logo */}
          <button onClick={() => go('#hero')} style={{ background:'none', border:'none', cursor:'pointer', padding:0, height:100, display:'flex', alignItems:'center' }}>
            <img
              src={isRTL ? '/logo.png' : '/logo-en.png'}
              alt="Bereshit"
              style={{ width: isRTL ? 'clamp(200px,18vw,280px)' : 'clamp(300px,30vw,440px)', height:'auto', marginLeft: isRTL ? 0 : -20 }}
            />
          </button>

          {/* Desktop nav links — absolutely centered */}
          <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', display:'flex', gap:52, alignItems:'center' }} className="hidden-mobile">
            {navItems.map(item => (
              <button key={item.href} onClick={() => go(item.href)} className={scrolled ? 'nav-link' : 'nav-link-dark'}>{item.label}</button>
            ))}
          </div>

          {/* Right side: lang toggle + hamburger */}
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            {/* Language toggle — premium circle */}
            <button
              onClick={toggle}
              title={lang === 'he' ? 'Switch to English' : 'עבור לעברית'}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: scrolled ? 'var(--green-dk)' : 'rgba(255,255,255,0.12)',
                border: scrolled ? 'none' : '1px solid rgba(255,255,255,0.3)',
                color: '#fff',
                cursor: 'pointer', display:'flex', alignItems:'center', justifyContent:'center',
                fontFamily: 'Heebo, sans-serif', fontWeight: 600,
                fontSize: '0.62rem', letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
                flexShrink: 0,
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.opacity = '0.9' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.opacity = '1' }}
            >
              {lang === 'he' ? 'EN' : 'HE'}
            </button>

            {/* Hamburger — mobile only */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="show-mobile" style={{ background:'none', border:'none', cursor:'pointer', padding:4, display:'flex', flexDirection:'column', gap:5 }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  width:22, height:1.5, background: menuOpen ? 'var(--green-md)' : (scrolled ? 'var(--charcoal)' : '#fff'),
                  display:'block', borderRadius:2, transition:'all 0.3s ease',
                  transform: menuOpen ? (i===0?'rotate(45deg) translate(4.5px,4.5px)':i===2?'rotate(-45deg) translate(4.5px,-4.5px)':'none'):'none',
                  opacity: menuOpen && i===1 ? 0 : 1
                }} />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        {navItems.map((item,i) => (
          <button key={item.href} onClick={() => go(item.href)} className="mobile-nav-item"
            style={{ animation: menuOpen ? `fadeUp 0.5s ${i*0.07}s ease both` : 'none', opacity: menuOpen ? undefined : 0 }}>
            {item.label}
          </button>
        ))}
        <button onClick={() => go('#contact')} className="btn-primary"
          style={{ animation: menuOpen ? 'fadeUp 0.5s 0.42s ease both' : 'none' }}>
          <span>{t.nav.ctaButton}</span>
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
        .nav-link-dark {
          position: relative;
          font-family: 'Heebo', sans-serif; font-weight: 300;
          font-size: 1.05rem; letter-spacing: 0.06em;
          color: rgba(255,255,255,0.72); transition: color 0.3s ease;
          background: none; border: none; cursor: pointer; padding: 0;
        }
        .nav-link-dark::after {
          content: ''; position: absolute; bottom: -4px; right: 0;
          width: 0; height: 1px; background: rgba(255,255,255,0.6);
          border-radius: 1px;
          transition: width 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .nav-link-dark:hover { color: #fff; }
        .nav-link-dark:hover::after { width: 100%; }
      `}</style>
    </>
  )
}
