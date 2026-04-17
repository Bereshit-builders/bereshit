import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { useSeoHead } from '../hooks/useSeoHead'

/**
 * Generic SEO service page.
 * Props:
 *   service: { slug, titleHe, titleEn, metaHe, metaEn, heroHe, heroEn,
 *               sections: [{ headingHe, headingEn, bodyHe, bodyEn }],
 *               faqHe: [{q,a}], faqEn: [{q,a}] }
 */
export default function ServicePage({ service }) {
  const navigate = useNavigate()
  const { lang, isRTL } = useLang()

  const title  = isRTL ? service.titleHe  : service.titleEn
  const meta   = isRTL ? service.metaHe   : service.metaEn
  const hero   = isRTL ? service.heroHe   : service.heroEn
  const faq    = isRTL ? service.faqHe    : service.faqEn

  const pageUrl = `https://www.bereshit-builders.co.il/services/${service.slug}`

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [service.slug]) // eslint-disable-line

  useSeoHead({
    canonical: pageUrl,
    alternates: [
      { hreflang: 'he-IL',    href: pageUrl },
      { hreflang: 'en',       href: pageUrl },
      { hreflang: 'x-default', href: pageUrl },
    ],
    title: `${title} | בראשית ל.ש ייזום ובנייה`,
    description: meta,
  })

  const schemaService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description: meta,
    url: pageUrl,
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://www.bereshit-builders.co.il/#business',
      name: 'בראשית ל.ש ייזום ובנייה בע״מ',
      url: 'https://www.bereshit-builders.co.il',
    },
    areaServed: { '@type': 'Country', name: 'Israel' },
  }

  const schemaBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'דף הבית', item: 'https://www.bereshit-builders.co.il/' },
      { '@type': 'ListItem', position: 2, name: title, item: pageUrl },
    ],
  }

  const schemaFAQ = faq?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null

  return (
    <div style={{ background: '#f7f6f2', minHeight: '100vh', direction: isRTL ? 'rtl' : 'ltr', color: '#111' }}>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
      {schemaFAQ && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />}

      {/* Sticky top bar */}
      <div style={{
        borderBottom: '1px solid rgba(17,17,17,0.07)',
        padding: '14px clamp(24px,6vw,88px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(247,246,242,0.96)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none', border: '1px solid rgba(17,17,17,0.14)',
            borderRadius: 100, padding: '7px 20px',
            color: '#545454', cursor: 'pointer',
            fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#111'; e.currentTarget.style.borderColor = 'rgba(17,17,17,0.35)' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#545454'; e.currentTarget.style.borderColor = 'rgba(17,17,17,0.14)' }}
        >{isRTL ? '→ חזרה לדף הבית' : '← Back to Home'}</button>

        <img
          src={isRTL ? '/logo.png' : '/logo-en.png'}
          alt="בראשית ל.ש ייזום ובנייה"
          style={{ height: isRTL ? 48 : 'auto', width: isRTL ? 'auto' : 140, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        />
      </div>

      {/* Hero banner */}
      <div style={{
        background: 'linear-gradient(135deg, #162a1f 0%, #2d5240 100%)',
        padding: 'clamp(56px,8vw,100px) clamp(24px,6vw,88px)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: '160px',
        }} />
        <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative' }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.72rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#7dad89', marginBottom: 20 }}>
            {isRTL ? 'בראשית ל.ש ייזום ובנייה' : 'Bereshit L.S. Development & Construction'}
          </p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif', fontWeight: 500,
            fontSize: 'clamp(2.2rem,5vw,4rem)', color: '#fff',
            lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 28,
          }}>{title}</h1>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: 'clamp(1rem,1.4vw,1.18rem)', color: 'rgba(255,255,255,0.75)', lineHeight: 1.9, maxWidth: 680 }}>
            {hero}
          </p>
          <div style={{ marginTop: 40, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a
              href="/#contact"
              style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 500, fontSize: '0.85rem',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#0b160e', background: '#7dad89',
                border: 'none', borderRadius: 100, padding: '14px 34px',
                cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
              }}
            >{isRTL ? 'צרו קשר לייעוץ חינם' : 'Free Consultation'}</a>
            <a
              href="/#projects"
              style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 400, fontSize: '0.85rem',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#fff', background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)', borderRadius: 100, padding: '14px 34px',
                cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
              }}
            >{isRTL ? 'הפרויקטים שלנו' : 'Our Projects'}</a>
          </div>
        </div>
      </div>

      {/* Content sections */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: 'clamp(48px,6vw,80px) clamp(24px,6vw,48px)' }}>

        {(isRTL ? service.sectionsHe : service.sectionsEn).map((sec, i) => (
          <div key={i} style={{ marginBottom: 56 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 3, height: 36, background: '#3e6b4e', borderRadius: 2, flexShrink: 0 }} />
              <h2 style={{
                fontFamily: 'Playfair Display, serif', fontWeight: 500,
                fontSize: 'clamp(1.4rem,2.5vw,2rem)', color: '#111', lineHeight: 1.2,
              }}>{sec.heading}</h2>
            </div>
            {Array.isArray(sec.body) ? (
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
                {sec.body.map((item, j) => (
                  <li key={j} style={{
                    background: '#fff', borderRadius: 14, padding: '20px 24px',
                    border: '1px solid rgba(17,17,17,0.06)',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    fontFamily: 'Heebo, sans-serif', fontWeight: 300,
                    fontSize: '0.95rem', color: '#545454', lineHeight: 1.8,
                    display: 'flex', gap: 12, alignItems: 'flex-start',
                  }}>
                    <span style={{ color: '#3e6b4e', fontWeight: 500, flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: 'clamp(0.95rem,1.2vw,1.05rem)', color: '#545454', lineHeight: 2 }}>
                {sec.body}
              </p>
            )}
          </div>
        ))}

        {/* Location relevance */}
        <div style={{ background: '#fff', borderRadius: 20, padding: '36px 40px', border: '1px solid rgba(17,17,17,0.06)', marginBottom: 56 }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 500, fontSize: '1.6rem', color: '#111', marginBottom: 16 }}>
            {isRTL ? 'אזורי הפעילות שלנו' : 'Our Service Areas'}
          </h2>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.98rem', color: '#545454', lineHeight: 2, marginBottom: 20 }}>
            {isRTL
              ? `חברת בראשית ל.ש ייזום ובנייה פעילה בכל רחבי ישראל, עם דגש על מרכז הארץ, תל אביב, גוש דן והאזורים הסמוכים. אנו מספקים שירותי ${service.titleHe} ברמה הגבוהה ביותר ללקוחות פרטיים, יזמים וחברות בנייה.`
              : `Bereshit L.S. Development & Construction operates throughout Israel, with a primary focus on the Tel Aviv metropolitan area, central Israel, and the greater Gush Dan region. We deliver premium ${service.titleEn} services to private clients, developers, and construction companies.`
            }
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {(isRTL
              ? ['תל אביב', 'מרכז הארץ', 'גוש דן', 'ישראל', 'רמת גן', 'פתח תקווה', 'ראשון לציון']
              : ['Tel Aviv', 'Central Israel', 'Gush Dan', 'Israel', 'Ramat Gan', 'Petah Tikva', 'Rishon LeZion']
            ).map(loc => (
              <span key={loc} style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 400, fontSize: '0.8rem',
                letterSpacing: '0.15em', color: '#3e6b4e',
                background: 'rgba(62,107,78,0.08)', borderRadius: 100,
                padding: '6px 16px',
              }}>{loc}</span>
            ))}
          </div>
        </div>

        {/* FAQ */}
        {faq?.length > 0 && (
          <div style={{ marginBottom: 56 }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 500, fontSize: '1.8rem', color: '#111', marginBottom: 32 }}>
              {isRTL ? 'שאלות נפוצות' : 'Frequently Asked Questions'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {faq.map((item, i) => (
                <details key={i} style={{ background: '#fff', borderRadius: 14, border: '1px solid rgba(17,17,17,0.07)', overflow: 'hidden' }}>
                  <summary style={{
                    padding: '20px 28px', cursor: 'pointer',
                    fontFamily: 'Heebo, sans-serif', fontWeight: 500, fontSize: '1rem', color: '#111',
                    listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    {item.q}
                    <span style={{ color: '#3e6b4e', fontSize: '1.4rem', fontWeight: 300, flexShrink: 0, marginRight: isRTL ? 16 : 0, marginLeft: isRTL ? 0 : 16 }}>+</span>
                  </summary>
                  <div style={{ padding: '0 28px 20px', fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: '#545454', lineHeight: 2 }}>
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #162a1f 0%, #2d5240 100%)',
          borderRadius: 24, padding: 'clamp(40px,5vw,60px)',
          textAlign: 'center',
        }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.75rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#7dad89', marginBottom: 16 }}>
            {isRTL ? 'מוכנים להתחיל?' : 'Ready to Begin?'}
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 500, fontSize: 'clamp(1.6rem,3vw,2.4rem)', color: '#fff', marginBottom: 16 }}>
            {isRTL ? `קבלו ייעוץ מקצועי ב${service.titleHe}` : `Get Professional ${service.titleEn} Consultation`}
          </h2>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '1rem', color: 'rgba(255,255,255,0.7)', marginBottom: 32, lineHeight: 1.8 }}>
            {isRTL ? 'אנו מזמינים אתכם ליצור קשר לקבלת ייעוץ מקצועי וליווי מלא לאורך כל הדרך.' : 'Contact us for professional advice and full support throughout every stage of your project.'}
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="/#contact"
              style={{
                fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '0.88rem',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#0b160e', background: '#7dad89',
                border: 'none', borderRadius: 100, padding: '15px 40px',
                cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
              }}
            >{isRTL ? 'צרו קשר עכשיו' : 'Contact Us Now'}</a>
          </div>
        </div>

        {/* Internal links to other services */}
        <div style={{ marginTop: 56 }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 300, fontSize: '0.75rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#969696', marginBottom: 20 }}>
            {isRTL ? 'השירותים שלנו' : 'Our Services'}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { slug: 'kablan-sheled', heLabel: 'קבלן שלד', enLabel: 'Structural Contractor' },
              { slug: 'avodot-gmar', heLabel: 'עבודות גמר', enLabel: 'Finishing Works' },
              { slug: 'yizamut-ubinyan', heLabel: 'יזמות ובנייה', enLabel: 'Development & Construction' },
              { slug: 'shikutzim', heLabel: 'שיפוצים', enLabel: 'Renovations' },
              { slug: 'nihul-proyektim', heLabel: 'ניהול פרויקטים', enLabel: 'Project Management' },
            ].filter(s => s.slug !== service.slug).map(s => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                style={{
                  fontFamily: 'Heebo, sans-serif', fontWeight: 400, fontSize: '0.85rem',
                  color: '#3e6b4e', background: 'rgba(62,107,78,0.07)',
                  border: '1px solid rgba(62,107,78,0.15)',
                  borderRadius: 100, padding: '9px 22px',
                  textDecoration: 'none', transition: 'all 0.25s ease',
                }}
              >{isRTL ? s.heLabel : s.enLabel}</Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
