import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSiteData } from '../data/store'
import { useLang } from '../context/LanguageContext'

const LABEL = { fontFamily: 'Heebo, sans-serif', fontSize: '0.62rem', fontWeight: 300, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--green-lt)', opacity: 0.85, marginBottom: 22 }
const LINK_BASE = { fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'rgba(255,255,255,0.42)', textDecoration: 'none', transition: 'color 0.25s ease', display: 'block', marginBottom: 12, background: 'none', border: 'none', cursor: 'pointer', padding: '1px 0' }

export default function Footer() {
  const siteData = useSiteData()
  const { t, isRTL } = useLang()
  const tf = t.footer
  const logoRef = useRef(null)

  useEffect(() => {
    const el = logoRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('footer-logo--visible'); observer.disconnect() } },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  const year = new Date().getFullYear()
  const { phones = [], emails = [] } = siteData.contacts

  const socialIcons = [
    { id: 'tiktok', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.14 8.14 0 004.78 1.52V6.73a4.85 4.85 0 01-1.01-.04z"/></svg> },
    { id: 'instagram', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg> },
    { id: 'facebook', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
  ].filter(s => siteData.social?.[s.id]?.visible && siteData.social[s.id].url?.trim())

  const navItems = [
    [tf.nav.home, '#hero'],
    [tf.nav.about, '#about'],
    [tf.nav.projects, '#projects'],
    [tf.nav.process, '#process'],
    [tf.nav.contact, '#contact'],
  ]

  const serviceLinks = isRTL
    ? [
        ['קבלן שלד', '/services/kablan-sheled'],
        ['עבודות גמר', '/services/avodot-gmar'],
        ['יזמות ובנייה', '/services/yizamut-ubinyan'],
        ['שיפוצים', '/services/shikutzim'],
        ['ניהול פרויקטים', '/services/nihul-proyektim'],
      ]
    : [
        ['Structural Contractor', '/services/kablan-sheled'],
        ['Finishing Works', '/services/avodot-gmar'],
        ['Development & Construction', '/services/yizamut-ubinyan'],
        ['Renovations', '/services/shikutzim'],
        ['Project Management', '/services/nihul-proyektim'],
      ]

  const legalLinks = [
    [tf.legal.accessibility, '/accessibility'],
    [tf.legal.terms, '/terms'],
    [tf.legal.privacy, '/privacy'],
    [tf.legal.cookies, '/cookies'],
  ]

  const phoneLabel   = isRTL ? 'טלפונים' : 'Phone'
  const emailLabel   = isRTL ? 'אימייל'   : 'Email'
  const addressLabel = isRTL ? 'כתובת'    : 'Address'
  const displayAddress = isRTL
    ? (siteData.contacts.address    || '')
    : (siteData.contacts.address_en || siteData.contacts.address || '')

  return (
    <footer style={{ background: '#060e09', color: 'rgba(255,255,255,0.5)', overflow: 'hidden', position: 'relative', direction: isRTL ? 'rtl' : 'ltr' }}>

      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '60vw', height: 280, background: 'radial-gradient(ellipse, rgba(45,82,64,0.16) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: 'clamp(7rem,16vw,18rem)', lineHeight: 1, color: 'rgba(255,255,255,0.02)', userSelect: 'none', pointerEvents: 'none', letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>בראשית</div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(48px,5vw,72px) clamp(24px,5vw,72px) 0', position: 'relative', zIndex: 1 }}>

        <div className="footer-top-band" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, paddingBottom: 40, borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: 48 }}>
          <img
            ref={logoRef}
            src={isRTL ? '/logo.png' : '/logo-en.png'}
            alt="Bereshit"
            className={`footer-logo${isRTL ? '' : ' footer-logo--en'}`}
            style={{ height: isRTL ? 'clamp(140px,16vw,220px)' : 'auto', width: isRTL ? 'auto' : 'clamp(300px,38vw,520px)', filter: 'brightness(0) invert(1)', marginBottom: 20 }}
          />
          <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(1rem,1.3vw,1.25rem)', color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, marginBottom: socialIcons.length > 0 ? 16 : 0, textAlign: 'center', maxWidth: 480 }}>
            {tf.tagline}
          </p>
          {socialIcons.length > 0 && (
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              {socialIcons.map(s => (
                <a key={s.id} href={siteData.social[s.id].url} target="_blank" rel="noopener noreferrer"
                  style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.35)', transition: 'all 0.3s ease', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green-lt)'; e.currentTarget.style.background = 'rgba(125,173,137,0.1)'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.35)' }}
                >{s.icon}</a>
              ))}
            </div>
          )}
        </div>

        <div className="footer-main-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.6fr 1.1fr', gap: 40, paddingBottom: 56, borderBottom: '1px solid rgba(255,255,255,0.06)', alignItems: 'start' }}>

          {/* Nav */}
          <div>
            <p style={{ ...LABEL, textAlign: isRTL ? 'right' : 'left' }}>{tf.navTitle}</p>
            {navItems.map(([label, href]) => (
              <button key={href} onClick={() => go(href)} style={{ ...LINK_BASE, textAlign: isRTL ? 'right' : 'left' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.42)'}
              >{label}</button>
            ))}
          </div>

          {/* Services SEO links */}
          <div>
            <p style={{ ...LABEL, textAlign: isRTL ? 'right' : 'left' }}>{isRTL ? 'השירותים שלנו' : 'Our Services'}</p>
            {serviceLinks.map(([label, href]) => (
              <Link key={href} to={href} style={{ ...LINK_BASE, textAlign: isRTL ? 'right' : 'left', fontSize: '0.88rem' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.42)'}
              >{label}</Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={{ ...LABEL, textAlign: isRTL ? 'right' : 'left' }}>{tf.contactTitle}</p>

            {phones.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.56rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(125,173,137,0.55)', marginBottom: 8 }}>{phoneLabel}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 28px' }}>
                  {phones.map(p => {
                    const pDesc = isRTL ? p.desc : (p.desc_en || p.desc)
                    return (
                      <div key={p.id}>
                        {pDesc && <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.58rem', color: 'rgba(125,173,137,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{pDesc}</p>}
                        <a href={`tel:${p.value}`} style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'rgba(255,255,255,0.42)', textDecoration: 'none', transition: 'color 0.25s ease', display: 'block', whiteSpace: 'nowrap' }}
                          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.42)'}
                        >{p.value}</a>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {emails.length > 0 && (
              <div style={{ marginBottom: displayAddress ? 20 : 0 }}>
                <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.56rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(125,173,137,0.55)', marginBottom: 8 }}>{emailLabel}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 28px' }}>
                  {emails.map(e => {
                    const eDesc = isRTL ? e.desc : (e.desc_en || e.desc)
                    return (
                      <div key={e.id}>
                        {eDesc && <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.58rem', color: 'rgba(125,173,137,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{eDesc}</p>}
                        <a href={`mailto:${e.value}`} style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'rgba(255,255,255,0.42)', textDecoration: 'none', transition: 'color 0.25s ease', display: 'block', whiteSpace: 'nowrap' }}
                          onMouseEnter={ev => ev.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                          onMouseLeave={ev => ev.currentTarget.style.color = 'rgba(255,255,255,0.42)'}
                        >{e.value}</a>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {displayAddress && (
              <div style={{ paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.56rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(125,173,137,0.55)', marginBottom: 8 }}>{addressLabel}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'rgba(255,255,255,0.42)' }}>{displayAddress}</p>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(displayAddress)}`} target="_blank" rel="noopener noreferrer" title={tf.addressBtn}
                    style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', border: '1px solid rgba(125,173,137,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(125,173,137,0.5)', textDecoration: 'none', transition: 'all 0.3s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green-lt)'; e.currentTarget.style.background = 'rgba(125,173,137,0.1)'; e.currentTarget.style.color = '#fff' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(125,173,137,0.2)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(125,173,137,0.5)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: isRTL ? 'flex-start' : 'flex-start' }}>
            <p style={{ ...LABEL, textAlign: isRTL ? 'right' : 'left' }}>{tf.ctaTitle}</p>
            <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(1rem,1.3vw,1.18rem)', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 28 }}>
              {tf.ctaBody}
            </p>
            <button className="btn-primary" onClick={() => go('#contact')} style={{ fontSize: '0.85rem', padding: '13px 28px' }}>
              <span>{tf.ctaBtn}</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar" style={{ padding: '24px 0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.75rem', color: 'rgba(255,255,255,0.18)', whiteSpace: 'normal', wordBreak: 'break-word' }}>
            {tf.copyright}
          </p>
          <div className="footer-bottom-links" style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            {legalLinks.map(([label, href]) => (
              <a key={href} href={href} style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.8rem', color: 'rgba(255,255,255,0.2)', textDecoration: 'none', transition: 'color 0.25s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}
              >{label}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .footer-main-grid { grid-template-columns: 1fr 1fr 1.4fr !important; gap: 32px !important; }
          .footer-main-grid > div:nth-child(2) { grid-column: 1 / 2 !important; }
        }
        @media (max-width: 900px) {
          .footer-main-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
        }
        @media (max-width: 768px) {
          .footer-top-band {
            padding-bottom: 24px !important;
            margin-bottom: 0 !important;
            gap: 12px !important;
          }
          .footer-logo { height: 80px !important; width: auto !important; margin-bottom: 0 !important; }
          .footer-logo--en { height: auto !important; width: clamp(200px, 70vw, 280px) !important; }
          .footer-top-band > p { font-size: 0.72rem !important; margin-bottom: 10px !important; }
          .footer-main-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
            padding-bottom: 0 !important;
            border-bottom: none !important;
          }
          .footer-main-grid > div {
            padding: 18px 0 !important;
            border-bottom: 1px solid rgba(255,255,255,0.05) !important;
          }
          .footer-main-grid > div:last-child { border-bottom: none !important; }
          .footer-main-grid > div:nth-child(2) > div { flex-direction: row !important; flex-wrap: wrap !important; }
          .footer-main-grid > div:last-child {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
          .footer-main-grid > div:last-child > p:first-child {
            font-size: 0.55rem !important;
            letter-spacing: 0.18em !important;
            white-space: normal !important;
            word-break: break-word !important;
          }
          .footer-main-grid > div:last-child > p:nth-child(2) {
            font-size: 0.95rem !important;
            margin-bottom: 16px !important;
          }
          .footer-bottom-bar {
            flex-direction: column !important; align-items: center !important;
            text-align: center !important; gap: 10px !important;
            padding: 16px 0 28px !important;
            border-top: 1px solid rgba(255,255,255,0.05) !important;
          }
          .footer-bottom-links { gap: 10px 14px !important; flex-wrap: wrap !important; justify-content: center !important; }
          .footer-bottom-links a { font-size: 0.7rem !important; }
        }
        .footer-logo {
          opacity: 0; transform: translateY(16px);
          transition: opacity 1.2s ease, transform 1.2s cubic-bezier(0.22,1,0.36,1), filter 0.8s ease;
          cursor: default;
        }
        .footer-logo--visible {
          opacity: 0.9; transform: translateY(0);
          animation: footerLogoBreathe 4s ease-in-out 1.4s infinite;
        }
        .footer-logo--visible:hover {
          transform: scale(1.04) !important;
          filter: brightness(0) invert(1) drop-shadow(0 0 22px rgba(125,173,137,0.55)) !important;
          opacity: 1; animation-play-state: paused;
        }
        @keyframes footerLogoBreathe {
          0%, 100% { opacity: 0.9; transform: scale(1); }
          50%       { opacity: 0.45; transform: scale(0.96); }
        }
      `}</style>
    </footer>
  )
}
