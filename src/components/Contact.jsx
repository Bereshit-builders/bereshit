import React, { useState, useRef, useEffect } from 'react'
import { addLead, useSiteData } from '../data/store'
import { useLang } from '../context/LanguageContext'

function useInView(t = 0.1) {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true) }, { threshold: t })
    if (ref.current) o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return [ref, v]
}

export default function Contact() {
  const siteData = useSiteData()
  const { t, isRTL } = useLang()
  const tc = t.contact
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState(null)

  const contacts = siteData.contacts

  const phoneIcon = <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 3h3.5l1.5 4-2 1.5A11 11 0 0012.5 13l1.5-2 4 1.5V16A2 2 0 0116 18C8.268 18 2 11.732 2 4a2 2 0 012-1z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
  const emailIcon = <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5a2 2 0 012-2h10a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="1.3"/><path d="M3 5l7 6 7-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>

  const address = isRTL
    ? (contacts.address    || '')
    : (contacts.address_en || contacts.address || '')
  const mapsUrl = address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : null

  const contactDetails = [
    ...(contacts.emails || []).map(e => ({
      icon: emailIcon,
      label: isRTL ? (e.desc || tc.labels.email) : (e.desc_en || e.desc || tc.labels.email),
      value: e.value,
      href: `mailto:${e.value}`,
      extra: null,
    })),
    ...(contacts.phones || []).map(p => ({
      icon: phoneIcon,
      label: isRTL ? (p.desc || tc.labels.phone) : (p.desc_en || p.desc || tc.labels.phone),
      value: p.value,
      href: `tel:${p.value}`,
      extra: null,
    })),
    ...(address ? [{
      icon: (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2C7.24 2 5 4.24 5 7c0 4.25 5 11 5 11s5-6.75 5-11c0-2.76-2.24-5-5-5z" stroke="currentColor" strokeWidth="1.3"/><circle cx="10" cy="7" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>),
      label: tc.labels.address,
      value: address,
      href: null,
      extra: mapsUrl,
    }] : []),
  ].filter(d => d.value)
  const [sectionRef, sectionV] = useInView(0.06)
  const [formRef, formV] = useInView(0.08)

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    addLead({ name: form.name, phone: form.phone, email: form.email || '', message: form.message })
    setSent(true)
  }

  const watermark = isRTL ? 'קשר' : 'Contact'

  return (
    <section id="contact" style={{
      background: '#F8F7F3',
      padding: 'clamp(100px,12vw,160px) clamp(24px,6vw,96px)',
      position: 'relative',
      overflow: 'hidden',
      direction: isRTL ? 'rtl' : 'ltr',
    }}>

      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(62,107,78,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(62,107,78,0.04) 1px, transparent 1px)',
        backgroundSize: '72px 72px',
      }} />

      <div style={{
        position: 'absolute', bottom: '-6%', left: '50%', transform: 'translateX(-50%)',
        fontFamily: 'Playfair Display, serif', fontWeight: 700,
        fontSize: 'clamp(7rem,14vw,16rem)', lineHeight: 1,
        color: 'rgba(62,107,78,0.055)', userSelect: 'none', pointerEvents: 'none',
        letterSpacing: '-0.03em', whiteSpace: 'nowrap',
      }}>{watermark}</div>

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div ref={sectionRef} className="contact-section-header" style={{
          textAlign: 'center', marginBottom: 80,
          opacity: sectionV ? 1 : 0, transform: sectionV ? 'none' : 'translateY(36px)',
          transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{ width: 48, height: 1, background: 'var(--green-md)', opacity: 0.45 }} />
            <span style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.74rem', letterSpacing: '0.46em', textTransform: 'uppercase', color: 'var(--green-md)' }}>{tc.overline}</span>
            <div style={{ width: 48, height: 1, background: 'var(--green-md)', opacity: 0.45 }} />
          </div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif', fontWeight: 400,
            fontSize: 'clamp(2.8rem,6vw,6rem)', lineHeight: 0.95,
            letterSpacing: '-0.03em', color: 'var(--charcoal)',
          }}>
            {isRTL
              ? <>נשמח<em style={{ fontStyle: 'italic', color: 'var(--green-md)' }}> לשמוע </em>מכם</>
              : <>We&apos;d Love to<em style={{ fontStyle: 'italic', color: 'var(--green-md)' }}> Hear</em></>
            }
          </h2>
          <p style={{
            fontFamily: 'Heebo, sans-serif', fontWeight: 300,
            fontSize: 'clamp(1rem,1.3vw,1.1rem)', color: 'rgba(17,17,17,0.45)',
            lineHeight: 2, marginTop: 28, maxWidth: 480, margin: '28px auto 0',
          }}>
            {tc.subtitle}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="contact-main-grid">

          {/* LEFT */}
          <div style={{
            opacity: sectionV ? 1 : 0, transform: sectionV ? 'none' : 'translateX(32px)',
            transition: 'opacity 0.9s 0.2s ease, transform 0.9s 0.2s cubic-bezier(0.22,1,0.36,1)',
          }}>

            <div className="contact-detail-cards" style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
              {contactDetails.map((d, i) => (
                <div key={i}
                  className="contact-detail-card"
                  role={d.href ? 'link' : undefined}
                  tabIndex={d.href ? 0 : undefined}
                  onClick={() => { if (d.href) window.open(d.href, d.href.startsWith('http') ? '_blank' : '_self') }}
                  onKeyDown={e => { if (d.href && (e.key === 'Enter' || e.key === ' ')) window.open(d.href, d.href.startsWith('http') ? '_blank' : '_self') }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 20,
                    background: '#fff', borderRadius: 'var(--radius-lg)',
                    padding: '24px 28px',
                    border: '1px solid rgba(62,107,78,0.1)',
                    boxShadow: '0 2px 20px rgba(0,0,0,0.04)',
                    textDecoration: 'none',
                    transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
                    cursor: d.href ? 'pointer' : 'default',
                  }}
                  onMouseEnter={e => { if (d.href) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(62,107,78,0.12)'; e.currentTarget.style.borderColor = 'rgba(62,107,78,0.25)' } }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 20px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = 'rgba(62,107,78,0.1)' }}
                >
                  <div className="contact-detail-icon" style={{
                    width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
                    background: 'var(--green-pale)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--green-dk)',
                  }}>
                    {d.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', fontWeight: 300, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--green-md)', marginBottom: 5 }}>{d.label}</p>
                    <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 400, fontSize: '0.95rem', color: 'var(--charcoal)' }}>{d.value}</p>
                  </div>
                  {d.extra && (
                    <a
                      href={d.extra}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      title={tc.labels.navigate}
                      style={{
                        flexShrink: 0, width: 36, height: 36, borderRadius: '50%',
                        background: 'var(--green-pale)',
                        border: '1px solid rgba(62,107,78,0.18)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--green-dk)', textDecoration: 'none',
                        transition: 'background 0.25s ease, border-color 0.25s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(62,107,78,0.14)'; e.currentTarget.style.borderColor = 'var(--green-md)' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'var(--green-pale)'; e.currentTarget.style.borderColor = 'rgba(62,107,78,0.18)' }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                      </svg>
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div style={{
              borderRight: isRTL ? '3px solid var(--green-md)' : 'none',
              borderLeft: isRTL ? 'none' : '3px solid var(--green-md)',
              paddingRight: isRTL ? 24 : 0,
              paddingLeft: isRTL ? 0 : 24,
            }}>
              <p style={{
                fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
                fontSize: 'clamp(1rem,1.4vw,1.15rem)',
                color: 'var(--green-dk)', lineHeight: 1.7, marginBottom: 14,
              }}>
                {isRTL ? '"כל שיחה היא ההתחלה של בית חדש."' : '"Every conversation is the beginning of something extraordinary."'}
              </p>
              <span style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 200, fontSize: '0.74rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--light)' }}>
                {isRTL ? 'צוות בראשית' : 'Bereshit Team'}
              </span>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div ref={formRef} className="contact-form-box" style={{
            background: '#fff',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(40px,5vw,60px)',
            boxShadow: '0 4px 40px rgba(0,0,0,0.06)',
            border: '1px solid rgba(62,107,78,0.09)',
            opacity: formV ? 1 : 0, transform: formV ? 'none' : 'translateY(36px)',
            transition: 'opacity 0.9s 0.15s ease, transform 0.9s 0.15s cubic-bezier(0.22,1,0.36,1)',
          }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '60px 32px' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'var(--green-pale)',
                  border: '1.5px solid rgba(62,107,78,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 28px',
                }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14l5.5 5.5L22 8" stroke="var(--green-md)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 400, color: 'var(--green-dk)', marginBottom: 12 }}>{tc.form.successTitle}</h3>
                <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, color: 'var(--mid)', fontSize: '0.95rem', lineHeight: 1.9 }}>{tc.form.successBody}</p>
              </div>
            ) : (
              <form onSubmit={submit}>

                <div style={{ marginBottom: 32 }}>
                  <p style={{ fontFamily: 'Playfair Display, serif', fontWeight: 400, fontSize: '1.5rem', color: 'var(--charcoal)', marginBottom: 6 }}>
                    {isRTL ? 'שלחו לנו הודעה' : 'Send Us a Message'}
                  </p>
                  <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.88rem', color: 'var(--light)', lineHeight: 1.8 }}>
                    {isRTL ? 'נחזור אליכם תוך יום עסקים' : 'We\'ll get back to you within one business day'}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }} className="contact-fields-grid">
                  {[
                    { name: 'name',  label: isRTL ? 'שם מלא' : 'Full Name',     placeholder: tc.form.namePlaceholder,  type: 'text' },
                    { name: 'phone', label: isRTL ? 'טלפון' : 'Phone Number',   placeholder: tc.form.phonePlaceholder, type: 'tel' },
                  ].map(f => (
                    <div key={f.name} style={{ marginBottom: 24 }}>
                      <label style={{
                        display: 'block', fontFamily: 'Heebo, sans-serif', fontSize: '0.74rem',
                        fontWeight: 300, letterSpacing: '0.26em', textTransform: 'uppercase',
                        color: focused === f.name ? 'var(--green-dk)' : 'var(--light)',
                        marginBottom: 10, transition: 'color 0.3s ease',
                      }}>{f.label}</label>
                      <input
                        name={f.name} type={f.type} value={form[f.name]}
                        onChange={handle} placeholder={f.placeholder} required
                        onFocus={() => setFocused(f.name)} onBlur={() => setFocused(null)}
                        style={{
                          width: '100%', background: focused === f.name ? 'var(--white)' : '#F8F7F3',
                          border: `1.5px solid ${focused === f.name ? 'var(--green-md)' : 'rgba(17,17,17,0.09)'}`,
                          borderRadius: 'var(--radius)',
                          padding: '15px 18px',
                          fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'var(--charcoal)',
                          outline: 'none',
                          boxShadow: focused === f.name ? '0 0 0 4px rgba(62,107,78,0.09)' : 'none',
                          transition: 'border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: 32 }}>
                  <label style={{
                    display: 'block', fontFamily: 'Heebo, sans-serif', fontSize: '0.58rem',
                    fontWeight: 300, letterSpacing: '0.26em', textTransform: 'uppercase',
                    color: focused === 'message' ? 'var(--green-dk)' : 'var(--light)',
                    marginBottom: 10, transition: 'color 0.3s ease',
                  }}>{isRTL ? 'הודעה' : 'Message'}</label>
                  <textarea
                    name="message" value={form.message} onChange={handle}
                    placeholder={tc.form.messagePlaceholder}
                    onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                    style={{
                      width: '100%', background: focused === 'message' ? 'var(--white)' : '#F8F7F3',
                      border: `1.5px solid ${focused === 'message' ? 'var(--green-md)' : 'rgba(17,17,17,0.09)'}`,
                      borderRadius: 'var(--radius)',
                      padding: '15px 18px',
                      fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: 'var(--charcoal)',
                      outline: 'none', resize: 'none', height: 140,
                      boxShadow: focused === 'message' ? '0 0 0 4px rgba(62,107,78,0.09)' : 'none',
                      transition: 'border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
                    }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '18px 36px', fontSize: '0.78rem' }}>
                  <span>{tc.form.submit}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: isRTL ? 'rotate(180deg)' : 'none' }}>
                    <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-main-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 540px) {
          .contact-fields-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          #contact {
            padding: 56px 16px 64px !important;
          }
          #contact h2 {
            font-size: clamp(2rem, 8vw, 2.8rem) !important;
          }
          #contact .contact-section-header {
            margin-bottom: 40px !important;
          }
          .contact-form-box {
            padding: 24px 20px !important;
            border-radius: 16px !important;
          }
          .contact-detail-card {
            padding: 14px 16px !important;
            gap: 12px !important;
          }
          .contact-detail-icon {
            width: 36px !important;
            height: 36px !important;
          }
          .contact-detail-icon svg {
            width: 16px !important;
            height: 16px !important;
          }
          .contact-detail-cards {
            gap: 10px !important;
            margin-bottom: 24px !important;
          }
        }
      `}</style>
    </section>
  )
}
