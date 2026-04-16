import React, { useState } from 'react'

const items = [
  { name:'דוד כהן', role:'בעל דירה, תל אביב', text:'תהליך הבנייה היה שקוף ומקצועי מהרגע הראשון. הצוות של בראשית ליווה אותנו בכל שלב ומסר בדיוק במועד שהובטח.' },
  { name:'מירב לוי', role:'משקיעת נדל״ן', text:'עבדתי עם הרבה קבלנים, אבל הרמה של בראשית שונה לחלוטין. מקצועיות, אמינות ואיכות בנייה שלא ראיתי בשום מקום אחר.' },
  { name:'יוסי אברהם', role:'יזם נדל״ן', text:'שיתוף הפעולה עם בראשית היה חוויה מעולה. הצוות הבין את הצרכים שלנו ויצר מוצר סופי שעלה על הציפיות.' },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section style={{ background:'var(--cream)', padding:'100px clamp(24px,6vw,100px)' }}>
      <div style={{ maxWidth:1000, margin:'0 auto' }}>

        <div className="reveal" style={{ textAlign:'center', marginBottom:56 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, marginBottom:18 }}>
            <div style={{ width:36, height:2, background:'var(--green-md)', borderRadius:2 }} />
            <p className="overline">לקוחות מספרים</p>
            <div style={{ width:36, height:2, background:'var(--green-md)', borderRadius:2 }} />
          </div>
          <h2 style={{ fontFamily:'Playfair Display,serif', fontWeight:500, fontSize:'clamp(2rem,3.5vw,3rem)', color:'var(--charcoal)' }}>
            מה אומרים עלינו
          </h2>
        </div>

        {/* Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:20 }}>
          {items.map((item, i) => (
            <div key={i}
              onClick={() => setActive(i)}
              style={{
                background: active === i ? 'var(--green-dk)' : 'var(--white)',
                borderRadius:'var(--radius)',
                padding:'36px 28px',
                cursor:'pointer',
                border: active === i ? 'none' : '1px solid var(--border-g)',
                boxShadow: active === i ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
                transition:'all 0.4s ease',
                transform: active === i ? 'translateY(-4px)' : 'none',
              }}>
              {/* Stars */}
              <div style={{ display:'flex', gap:4, marginBottom:20 }}>
                {[...Array(5)].map((_,j) => (
                  <span key={j} style={{ color: active === i ? 'var(--green-lt)' : 'var(--green-md)', fontSize:'0.9rem' }}>★</span>
                ))}
              </div>
              <p style={{ fontFamily:'Heebo,sans-serif', fontWeight:300, fontSize:'1.05rem', color: active === i ? 'rgba(255,255,255,0.88)' : 'var(--mid)', lineHeight:1.9, marginBottom:28 }}>
                ״{item.text}״
              </p>
              <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                <div style={{ width:40, height:40, borderRadius:'50%', background: active === i ? 'rgba(255,255,255,0.15)' : 'var(--green-pale)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <span style={{ fontFamily:'Playfair Display,serif', fontWeight:500, fontSize:'1rem', color: active === i ? '#fff' : 'var(--green-dk)' }}>{item.name[0]}</span>
                </div>
                <div>
                  <p style={{ fontFamily:'Heebo,sans-serif', fontWeight:600, fontSize:'1rem', color: active === i ? '#fff' : 'var(--charcoal)' }}>{item.name}</p>
                  <p style={{ fontFamily:'Heebo,sans-serif', fontWeight:300, fontSize:'0.88rem', color: active === i ? 'rgba(255,255,255,0.6)' : 'var(--light)' }}>{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
