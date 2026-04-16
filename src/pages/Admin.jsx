import { useState, useEffect, useRef, useCallback, memo } from 'react'
import {
  getData, useSiteData, pushToServer,
  addLead, markLeadRead, deleteLead,
  saveProject, deleteProject,
  saveContacts, saveAbout, saveMedia, saveSocial, ytVideoId,
  adminLogin, adminLogout, isAdminLoggedIn, checkAdminSession, getLoginState,
} from '../data/store'

// ── Shared styles ────────────────────────────────────────────────
const card  = { background: '#fff', borderRadius: 12, border: '1px solid #e8ede9', padding: '24px 28px', marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }
const inp   = { width: '100%', padding: '10px 14px', border: '1.5px solid #d4e0d6', borderRadius: 8, fontFamily: 'Heebo, sans-serif', fontSize: '0.88rem', color: '#1a1a1a', outline: 'none', boxSizing: 'border-box', background: '#f8faf8' }
const btn   = (v = 'primary') => ({
  fontFamily: 'Heebo, sans-serif', fontWeight: 500, fontSize: '0.78rem', cursor: 'pointer', borderRadius: 8, padding: '9px 18px', border: 'none', transition: 'all 0.2s',
  ...(v === 'primary'   ? { background: '#3e6b4e', color: '#fff' } : {}),
  ...(v === 'danger'    ? { background: '#fee2e2', color: '#b91c1c', border: '1px solid #fca5a5' } : {}),
  ...(v === 'ghost'     ? { background: 'transparent', color: '#3e6b4e', border: '1px solid #a7c4b0' } : {}),
  ...(v === 'secondary' ? { background: '#f0f5f1', color: '#3e6b4e', border: '1px solid #c8dece' } : {}),
})
const lbl    = { fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', fontWeight: 500, color: '#4a6652', display: 'block', marginBottom: 6, letterSpacing: '0.04em' }
const secTtl = { fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '1.05rem', color: '#1a2e22', marginBottom: 18 }

// ── Tiny hook: only unread count — used by top bar badge ─────────
function useUnreadCount() {
  const [count, setCount] = useState(() => (getData().leads || []).filter(l => !l.read).length)
  useEffect(() => {
    const update = () => setCount((getData().leads || []).filter(l => !l.read).length)
    window.addEventListener('bereshit_data_change', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('bereshit_data_change', update)
      window.removeEventListener('storage', update)
    }
  }, [])
  return count
}

// ── Login Screen ─────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [err, setErr] = useState('')
  const [locked, setLocked] = useState(false)
  const [remaining, setRemaining] = useState(0)

  useEffect(() => {
    const s = getLoginState()
    if (s.locked) { setLocked(true); setRemaining(s.remaining) }
    const iv = setInterval(() => {
      const ns = getLoginState()
      if (!ns.locked) { setLocked(false); clearInterval(iv) }
      else setRemaining(ns.remaining)
    }, 10000)
    return () => clearInterval(iv)
  }, [])

  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!u.trim() || !p.trim()) { setErr('יש למלא שם משתמש וסיסמה'); return }
    setLoading(true)
    try {
      const res = await adminLogin(u, p)
      if (res.ok) { onLogin(); return }
      if (res.locked) { setLocked(true); setRemaining(res.remaining); setErr(`יותר מדי ניסיונות. נסה שוב בעוד ${res.remaining} דקות.`); return }
      setErr(`שם משתמש או סיסמה שגויים${res.attemptsLeft > 0 ? ` (${res.attemptsLeft} ניסיונות נותרו)` : ''}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a100c', display: 'flex', alignItems: 'center', justifyContent: 'center', direction: 'rtl' }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: '48px 40px', width: 380, boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
        <img src="/logo.png" alt="בראשית" style={{ height: 80, display: 'block', margin: '0 auto 28px' }} />
        <h2 style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '1.2rem', textAlign: 'center', color: '#1a2e22', marginBottom: 28 }}>כניסה לממשק ניהול</h2>
        {locked ? (
          <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 10, padding: '16px 20px', textAlign: 'center' }}>
            <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.9rem', color: '#b91c1c', fontWeight: 600 }}>חשבון נעול זמנית</p>
            <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.8rem', color: '#b91c1c', marginTop: 6 }}>נסה שוב בעוד {remaining} דקות</p>
          </div>
        ) : (
          <form onSubmit={submit} autoComplete="off">
            <div style={{ marginBottom: 16 }}>
              <label style={lbl}>שם משתמש</label>
              <input style={inp} value={u} onChange={e => { setU(e.target.value); setErr('') }} placeholder="admin" autoComplete="username" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={lbl}>סיסמה</label>
              <input style={inp} type="password" value={p} onChange={e => { setP(e.target.value); setErr('') }} placeholder="••••••••" autoComplete="current-password" />
            </div>
            {err && <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.8rem', color: '#b91c1c', marginBottom: 14, textAlign: 'center' }}>{err}</p>}
            <button type="submit" disabled={loading} style={{ ...btn('primary'), width: '100%', padding: '12px', fontSize: '0.9rem', borderRadius: 10, opacity: loading ? 0.7 : 1 }}>{loading ? 'מתחבר...' : 'כניסה'}</button>
          </form>
        )}
      </div>
    </div>
  )
}

// ── Image Picker (single image: URL + Upload) ────────────────────
function ImagePicker({ value, onChange, label: pickerLabel }) {
  const [mode, setMode] = useState(value?.startsWith('data:') ? 'upload' : 'url')
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => onChange(ev.target.result)
    reader.readAsDataURL(file)
    setMode('upload')
  }

  return (
    <div style={{ marginBottom: 18 }}>
      <label style={lbl}>{pickerLabel}</label>
      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        {['url', 'upload'].map(m => (
          <button key={m} type="button" onClick={() => setMode(m)} style={{ ...btn(mode === m ? 'primary' : 'secondary'), padding: '6px 14px', fontSize: '0.72rem' }}>
            {m === 'url' ? '🔗 URL' : '📁 העלאה'}
          </button>
        ))}
      </div>
      {mode === 'url' ? (
        <input style={inp} value={value?.startsWith('data:') ? '' : (value || '')} placeholder="https://..." onChange={e => onChange(e.target.value)} />
      ) : (
        <div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
          <button type="button" onClick={() => fileRef.current.click()} style={{ ...btn('ghost'), width: '100%', padding: '12px' }}>
            {value?.startsWith('data:') ? '✓ תמונה הועלתה — לחץ לשינוי' : '+ בחר קובץ תמונה'}
          </button>
        </div>
      )}
      {value && <img src={value} alt="" style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8, marginTop: 10 }} onError={e => e.target.style.display = 'none'} />}
    </div>
  )
}

// ── Gallery Picker (multiple images: file upload + URL) ──────────
function GalleryPicker({ value = [], onChange }) {
  const [urlInput, setUrlInput] = useState('')
  const fileRef = useRef()

  const addUrl = () => {
    const url = urlInput.trim()
    if (!url) return
    onChange([...value, url])
    setUrlInput('')
  }

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    let loaded = 0
    const results = new Array(files.length)
    files.forEach((file, i) => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        results[i] = ev.target.result
        loaded++
        if (loaded === files.length) onChange([...value, ...results.filter(Boolean)])
      }
      reader.readAsDataURL(file)
    })
    e.target.value = ''
  }

  const removeImg = (idx) => onChange(value.filter((_, i) => i !== idx))

  return (
    <div style={{ marginBottom: 20 }}>
      <label style={lbl}>גלריית תמונות נוספות</label>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handleFiles} />
        <button type="button" onClick={() => fileRef.current.click()} style={{ ...btn('secondary'), fontSize: '0.75rem', padding: '7px 14px' }}>
          📁 העלאת קבצים
        </button>
        <div style={{ display: 'flex', flex: 1, gap: 6, minWidth: 220 }}>
          <input
            style={{ ...inp, marginBottom: 0, flex: 1, direction: 'ltr' }}
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addUrl() } }}
            placeholder="https://example.com/image.jpg"
          />
          <button type="button" onClick={addUrl} style={{ ...btn('ghost'), padding: '7px 14px', fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
            + הוסף URL
          </button>
        </div>
      </div>
      {value.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 10 }}>
          {value.map((src, i) => (
            <div key={i} style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '1.5px solid #d4e0d6' }}>
              <img src={src} alt="" style={{ width: '100%', height: 80, objectFit: 'cover', display: 'block' }} onError={e => { e.target.style.background = '#f0f0f0' }} />
              <button type="button" onClick={() => removeImg(i)} style={{ position: 'absolute', top: 4, left: 4, width: 22, height: 22, borderRadius: '50%', background: 'rgba(185,28,28,0.85)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.78rem', color: '#9ab0a0', marginTop: 4 }}>לא נוספו תמונות לגלריה</p>
      )}
    </div>
  )
}

// ── Contact Item Row ─────────────────────────────────────────────
// Each row is a fully self-contained component with its own local state.
// CRITICAL: No useEffect that syncs from item prop — this was causing resets.
// State initializes ONCE from item on mount. Updates go to parent only on blur.
const ContactItemRow = memo(function ContactItemRow({ item, isActive, onSetActive, onRemove, onSave, valuePlaceholder, descPlaceholder, descEnPlaceholder }) {
  const [value,   setValue]   = useState(item.value)
  const [desc,    setDesc]    = useState(item.desc    || '')
  const [descEn,  setDescEn]  = useState(item.desc_en || '')

  // Save to parent/store on blur — NOT on every keystroke
  const flushValue = useCallback(() => onSave(item.id, { value, desc, desc_en: descEn }), [item.id, value, desc, descEn, onSave])

  return (
    <div style={{ background: isActive ? '#f0f8f2' : '#fafafa', border: `1.5px solid ${isActive ? '#7ab892' : '#e8ede9'}`, borderRadius: 10, padding: '12px 14px', marginBottom: 10 }}>
      <div className="admin-contact-row-inputs" style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          style={{ ...inp, flex: 2 }}
          value={value}
          placeholder={valuePlaceholder}
          onChange={e => setValue(e.target.value)}
          onBlur={flushValue}
        />
        <input
          style={{ ...inp, flex: 1 }}
          value={desc}
          placeholder={descPlaceholder}
          onChange={e => setDesc(e.target.value)}
          onBlur={flushValue}
        />
        <input
          style={{ ...inp, flex: 1, direction: 'ltr' }}
          value={descEn}
          placeholder={descEnPlaceholder || 'Label (EN)'}
          onChange={e => setDescEn(e.target.value)}
          onBlur={flushValue}
          dir="ltr"
        />
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={{ ...btn(isActive ? 'primary' : 'secondary'), fontSize: '0.72rem', padding: '6px 14px' }} onClick={() => { flushValue(); onSetActive(item.id) }}>
          {isActive ? '★ פעיל לכפתור' : 'הגדר לכפתור'}
        </button>
        <button style={{ ...btn('danger'), fontSize: '0.72rem', padding: '6px 12px' }} onClick={() => onRemove(item.id)}>מחק</button>
        {isActive && <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.68rem', color: '#3e6b4e' }}>✓ מחובר לכפתור הצף</span>}
      </div>
    </div>
  )
})

// ── Contacts Tab ─────────────────────────────────────────────────
// IMPORTANT: Does NOT use useSiteData() — that would cause re-renders from store
// changes (e.g. leads update) which would reset ContactItemRow's local state.
// Loads once from getData() on mount. Pushes updates to store only on user action.
const ContactsTab = memo(function ContactsTab() {
  const [contacts, setContacts] = useState(() => getData().contacts)

  // Stable persist function — does NOT trigger re-render of ContactsTab
  // because setContacts is called with same reference shape
  const persist = useCallback((next) => {
    setContacts(next)
    saveContacts(next)
    pushToServer()
  }, [])

  const addItem    = (field) => {
    const next = { ...contacts, [field]: [...contacts[field], { id: Date.now().toString(), value: '', desc: '' }] }
    persist(next)
  }
  const removeItem = (field, id) => {
    const next = { ...contacts, [field]: contacts[field].filter(x => x.id !== id) }
    persist(next)
  }
  const setActive = (key, id) => {
    const next = { ...contacts, active: { ...contacts.active, [key]: id } }
    persist(next)
  }

  // Called from ContactItemRow on blur — update one item without losing other rows' state
  // Uses functional updater so it reads the latest contacts ref
  const makeUpdater = (field) => useCallback((id, patch) => {
    setContacts(prev => {
      const next = { ...prev, [field]: prev[field].map(x => x.id === id ? { ...x, ...patch } : x) }
      saveContacts(next)
      return next
    })
  }, [field]) // eslint-disable-line

  const phoneUpdater   = useCallback((id, patch) => setContacts(prev => { const n = { ...prev, phones:   prev.phones.map(x   => x.id === id ? { ...x, ...patch } : x) }; saveContacts(n); pushToServer(); return n }), [])
  const emailUpdater   = useCallback((id, patch) => setContacts(prev => { const n = { ...prev, emails:   prev.emails.map(x   => x.id === id ? { ...x, ...patch } : x) }; saveContacts(n); pushToServer(); return n }), [])
  const waUpdater      = useCallback((id, patch) => setContacts(prev => { const n = { ...prev, whatsapp: prev.whatsapp.map(x => x.id === id ? { ...x, ...patch } : x) }; saveContacts(n); pushToServer(); return n }), [])

  const Section = ({ title, field, activeKey, updater, valuePlaceholder, descPlaceholder, descEnPlaceholder, max = 5 }) => (
    <div style={{ ...card, marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <p style={{ ...secTtl, marginBottom: 0 }}>{title}</p>
        {contacts[field].length < max && <button style={btn('ghost')} onClick={() => addItem(field)}>+ הוסף</button>}
      </div>
      {contacts[field].length === 0 && (
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', color: '#9ab0a0' }}>אין פרטים. לחץ "+ הוסף".</p>
      )}
      <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.62rem', color: '#9ab0a0', flex: 2 }}>ערך</p>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.62rem', color: '#9ab0a0', flex: 1 }}>תיאור (עברית)</p>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.62rem', color: '#9ab0a0', flex: 1 }}>Label (English)</p>
      </div>
      {contacts[field].map(item => (
        <ContactItemRow
          key={item.id}
          item={item}
          isActive={contacts.active[activeKey] === item.id}
          onSetActive={(id) => setActive(activeKey, id)}
          onRemove={(id) => removeItem(field, id)}
          onSave={updater}
          valuePlaceholder={valuePlaceholder}
          descPlaceholder={descPlaceholder}
          descEnPlaceholder={descEnPlaceholder}
        />
      ))}
    </div>
  )

  const [address,   setAddress]   = useState(contacts.address    || '')
  const [addressEn, setAddressEn] = useState(contacts.address_en || '')
  const [addrSaved, setAddrSaved] = useState(false)

  const saveAddress = () => {
    const next = { ...contacts, address, address_en: addressEn }
    persist(next)
    setAddrSaved(true)
    setTimeout(() => setAddrSaved(false), 2500)
  }

  return (
    <div>
      <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 24 }}>פרטי קשר</h2>
      <Section title="📞 מספרי טלפון"   field="phones"   activeKey="phone"    updater={phoneUpdater} valuePlaceholder="050-000-0000"        descPlaceholder="תיאור (משרד / נייד...)" descEnPlaceholder="Office / Mobile..." />
      <Section title="📧 כתובות אימייל" field="emails"   activeKey="email"    updater={emailUpdater} valuePlaceholder="info@example.com"     descPlaceholder="תיאור (כללי / תמיכה...)" descEnPlaceholder="General / Support..." />
      <Section title="💬 WhatsApp"       field="whatsapp" activeKey="whatsapp" updater={waUpdater}    valuePlaceholder="972500000000 (ללא +)" descPlaceholder="תיאור" descEnPlaceholder="Label (EN)" max={10} />

      {/* Address */}
      <div style={{ ...card, marginBottom: 16 }}>
        <p style={{ ...secTtl, marginBottom: 14 }}>📍 כתובת העסק</p>
        <div className="admin-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          <div>
            <label style={lbl}>כתובת (עברית)</label>
            <input style={inp} value={address} onChange={e => setAddress(e.target.value)} placeholder="תל אביב, ישראל" dir="rtl" />
          </div>
          <div>
            <label style={{ ...lbl, direction: 'ltr', textAlign: 'left' }}>Address (English)</label>
            <input style={{ ...inp, direction: 'ltr' }} value={addressEn} onChange={e => setAddressEn(e.target.value)} placeholder="Tel Aviv, Israel" dir="ltr" />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button style={{ ...btn('primary'), padding: '9px 22px' }} onClick={saveAddress}>שמור כתובת</button>
          {addrSaved && <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.8rem', color: '#3e6b4e' }}>✓ נשמר</span>}
        </div>
      </div>

      <div style={{ ...card, background: '#f0f8f2', border: '1px solid #a7c4b0' }}>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.8rem', color: '#3e6b4e' }}>
          ✓ כל הפרטים מוצגים באזור יצירת קשר באתר. הפרט המסומן "פעיל לכפתור" מחובר לכפתורים הצפים.
        </p>
      </div>
    </div>
  )
})

// ── Leads Tab ────────────────────────────────────────────────────
function LeadsTab() {
  const data  = useSiteData()
  const leads = data.leads || []
  const unread = leads.filter(l => !l.read).length

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 0 }}>פניות ולידים</h2>
        {unread > 0 && <span style={{ background: '#3e6b4e', color: '#fff', fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', fontWeight: 600, borderRadius: 100, padding: '3px 10px' }}>{unread} חדשות</span>}
      </div>
      {leads.length === 0 ? (
        <div style={{ ...card, textAlign: 'center', padding: '48px 24px' }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', color: '#9ab0a0', fontSize: '0.9rem' }}>אין פניות עדיין. פניות מהאתר יופיעו כאן.</p>
        </div>
      ) : leads.map(lead => (
        <div key={lead.id} style={{ ...card, borderRight: `4px solid ${lead.read ? '#d4e0d6' : '#3e6b4e'}`, opacity: lead.read ? 0.78 : 1 }}>
          <div className="admin-lead-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {!lead.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3e6b4e', display: 'inline-block', flexShrink: 0 }} />}
              <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '0.95rem', color: '#1a2e22' }}>{lead.name}</p>
            </div>
            <div className="admin-lead-actions" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.7rem', color: '#9ab0a0' }}>
                {new Date(lead.date).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })}
              </p>
              {!lead.read && <button style={btn('secondary')} onClick={() => markLeadRead(lead.id)}>סמן כנקרא</button>}
              <button style={btn('danger')} onClick={() => deleteLead(lead.id)}>מחק</button>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginBottom: lead.message ? 12 : 0, flexWrap: 'wrap' }}>
            {lead.phone && <a href={`tel:${lead.phone}`} style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.85rem', color: '#3e6b4e', textDecoration: 'none' }}>📞 {lead.phone}</a>}
            {lead.email && <a href={`mailto:${lead.email}`} style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.85rem', color: '#3e6b4e', textDecoration: 'none' }}>✉️ {lead.email}</a>}
          </div>
          {lead.message && <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.85rem', color: '#4a6652', lineHeight: 1.7, background: '#f8faf8', padding: '12px 16px', borderRadius: 8 }}>{lead.message}</p>}
        </div>
      ))}
    </div>
  )
}

// ── Projects Tab ─────────────────────────────────────────────────
function ProjectsTab() {
  const data     = useSiteData()
  const projects = data.projects || []
  const [editing, setEditing] = useState(null)
  const [form, setForm]       = useState({})

  const openNew  = () => { setForm({ id: Date.now().toString(), title: '', title_en: '', type: '', type_en: '', year: new Date().getFullYear().toString(), location: '', location_en: '', status: 'בביצוע', status_en: 'In Progress', description: '', description_en: '', thumb: '', heroImg: '', gallery: [] }); setEditing('new') }
  const openEdit = (p) => { setForm({ ...p, gallery: p.gallery || [], title_en: p.title_en || '', type_en: p.type_en || '', location_en: p.location_en || '', status_en: p.status_en || '', description_en: p.description_en || '' }); setEditing(p.id) }
  const cancel   = () => { setEditing(null); setForm({}) }

  const [projLang, setProjLang] = useState('he')

  const handleSave = () => {
    saveProject({
      ...form,
      thumb:   form.thumb   || form.heroImg,
      heroImg: form.heroImg || form.thumb,
      details: [
        { label: 'סוג',    label_en: 'Type',     value: form.type,     value_en: form.type_en     || '' },
        { label: 'מיקום',  label_en: 'Location', value: form.location, value_en: form.location_en || '' },
        { label: 'שנה',    label_en: 'Year',     value: form.year,     value_en: form.year        || '' },
        { label: 'סטטוס',  label_en: 'Status',   value: form.status,   value_en: form.status_en   || '' },
      ],
    })
    pushToServer()
    cancel()
  }

  const isProjHe = projLang === 'he'

  if (editing) return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button style={btn('ghost')} onClick={cancel}>← חזרה</button>
        <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 0 }}>{editing === 'new' ? 'פרויקט חדש' : 'עריכת פרויקט'}</h2>
      </div>

      {/* Language tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, background: '#f0f5f1', borderRadius: 8, padding: 4, width: 'fit-content' }}>
        {[['he', 'עברית'], ['en', 'English']].map(([l, label]) => (
          <button key={l} type="button" onClick={() => setProjLang(l)} style={{ ...btn(projLang === l ? 'primary' : 'secondary'), padding: '7px 20px', fontSize: '0.8rem' }}>{label}</button>
        ))}
      </div>

      <div style={card}>
        {isProjHe ? (
          <>
            <div className="admin-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 4 }}>
              {[
                { key: 'title',    label: 'כותרת * (עברית)',  placeholder: 'שם הפרויקט' },
                { key: 'type',     label: 'סוג (עברית)',       placeholder: 'מגורים / מסחרי' },
                { key: 'year',     label: 'שנה',               placeholder: '2024' },
                { key: 'location', label: 'מיקום (עברית)',     placeholder: 'תל אביב' },
                { key: 'status',   label: 'סטטוס (עברית)',     placeholder: 'הושלם / בביצוע' },
              ].map(f => (
                <div key={f.key}>
                  <label style={lbl}>{f.label}</label>
                  <input style={inp} value={form[f.key] || ''} placeholder={f.placeholder} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} dir="rtl" />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 16, marginTop: 8 }}>
              <label style={lbl}>תיאור (עברית)</label>
              <textarea style={{ ...inp, height: 90, resize: 'vertical', direction: 'rtl' }} value={form.description || ''} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="תיאור הפרויקט..." dir="rtl" />
            </div>
          </>
        ) : (
          <>
            <div className="admin-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 4 }}>
              {[
                { key: 'title_en',    label: 'Title * (English)',    placeholder: 'Project name' },
                { key: 'type_en',     label: 'Type (English)',        placeholder: 'Residential / Commercial' },
                { key: 'year',        label: 'Year',                  placeholder: '2024' },
                { key: 'location_en', label: 'Location (English)',    placeholder: 'Tel Aviv' },
                { key: 'status_en',   label: 'Status (English)',      placeholder: 'Completed / In Progress' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ ...lbl, direction: 'ltr', textAlign: 'left' }}>{f.label}</label>
                  <input style={{ ...inp, direction: 'ltr' }} value={form[f.key] || ''} placeholder={f.placeholder} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} dir="ltr" />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 16, marginTop: 8 }}>
              <label style={{ ...lbl, direction: 'ltr', textAlign: 'left' }}>Description (English)</label>
              <textarea style={{ ...inp, height: 90, resize: 'vertical', direction: 'ltr' }} value={form.description_en || ''} onChange={e => setForm(p => ({ ...p, description_en: e.target.value }))} placeholder="Project description..." dir="ltr" />
            </div>
          </>
        )}
        <div className="admin-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <ImagePicker label="תמונה ראשית *" value={form.heroImg} onChange={v => setForm(p => ({ ...p, heroImg: v }))} />
          <ImagePicker label="תמונה ממוזערת (אופציונלי)" value={form.thumb} onChange={v => setForm(p => ({ ...p, thumb: v }))} />
        </div>
        <GalleryPicker value={form.gallery || []} onChange={gallery => setForm(p => ({ ...p, gallery }))} />
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ ...btn('primary'), padding: '11px 28px' }} onClick={handleSave} disabled={!form.title || (!form.heroImg && !form.thumb)}>שמור פרויקט</button>
          <button style={btn('ghost')} onClick={cancel}>ביטול</button>
        </div>
      </div>
    </div>
  )

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 0 }}>פרויקטים ({projects.length})</h2>
        <button style={{ ...btn('primary'), padding: '10px 20px' }} onClick={openNew}>+ פרויקט חדש</button>
      </div>
      {projects.length === 0 && (
        <div style={{ ...card, textAlign: 'center', padding: '48px 24px' }}>
          <p style={{ fontFamily: 'Heebo, sans-serif', color: '#9ab0a0' }}>אין פרויקטים. לחץ "+ פרויקט חדש".</p>
        </div>
      )}
      {projects.map(p => (
        <div key={p.id} className="admin-project-row" style={{ ...card, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          {(p.thumb || p.heroImg) && <img src={p.thumb || p.heroImg} alt={p.title} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} onError={e => { e.target.style.display = 'none' }} />}
          <div style={{ flex: 1, minWidth: 120 }}>
            <p style={{ fontFamily: 'Heebo, sans-serif', fontWeight: 600, fontSize: '0.95rem', color: '#1a2e22', marginBottom: 4 }}>{p.title}</p>
            <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.78rem', color: '#7a9a82' }}>{[p.type, p.location, p.year].filter(Boolean).join(' · ')}</p>
          </div>
          <div className="admin-project-row-actions" style={{ display: 'flex', gap: 8 }}>
            <button style={btn('secondary')} onClick={() => openEdit(p)}>עריכה</button>
            <button style={btn('danger')} onClick={() => { if (confirm('למחוק את הפרויקט?')) { deleteProject(p.id); pushToServer() } }}>מחק</button>
          </div>
        </div>
      ))}
    </div>
  )
}

// ── About Tab ────────────────────────────────────────────────────
// Uses local state only — saves to store on button click, not on every keystroke
function AboutTab() {
  const aboutData = getData().about || {}
  const [quotHe,  setQuotHe]  = useState(() => aboutData.quote      || '')
  const [bodyHe,  setBodyHe]  = useState(() => (aboutData.paragraphs    || []).join('\n\n'))
  const [quotEn,  setQuotEn]  = useState(() => aboutData.quote_en    || '')
  const [bodyEn,  setBodyEn]  = useState(() => (aboutData.paragraphs_en || []).join('\n\n'))
  const [lang,    setLang]    = useState('he')
  const [saved,   setSaved]   = useState(false)

  const handleSave = () => {
    const paragraphs    = bodyHe.split(/\n{2,}/).map(p => p.trim()).filter(Boolean)
    const paragraphs_en = bodyEn.split(/\n{2,}/).map(p => p.trim()).filter(Boolean)
    saveAbout({ quote: quotHe, paragraphs, quote_en: quotEn, paragraphs_en })
    pushToServer()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const isHe = lang === 'he'
  const quote = isHe ? quotHe : quotEn
  const body  = isHe ? bodyHe : bodyEn
  const setQuote = isHe ? setQuotHe : setQuotEn
  const setBody  = isHe ? setBodyHe : setBodyEn

  return (
    <div>
      <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 24 }}>אודות החברה</h2>

      {/* Language tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, background: '#f0f5f1', borderRadius: 8, padding: 4, width: 'fit-content' }}>
        {[['he', 'עברית'], ['en', 'English']].map(([l, label]) => (
          <button key={l} type="button" onClick={() => setLang(l)} style={{ ...btn(lang === l ? 'primary' : 'secondary'), padding: '7px 20px', fontSize: '0.8rem' }}>{label}</button>
        ))}
      </div>

      <div style={card}>
        <div style={{ marginBottom: 24 }}>
          <label style={{ ...lbl, fontSize: '0.8rem', marginBottom: 10 }}>
            {isHe ? 'ציטוט / כותרת פנימית (עברית)' : 'Quote / Internal heading (English)'}
          </label>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: '#9ab0a0', marginBottom: 8 }}>
            {isHe ? 'מוצג בגדול ובצבע ירוק בראש הסקשן' : 'Displayed large in green at the top of the section'}
          </p>
          <input
            style={inp}
            value={quote}
            onChange={e => setQuote(e.target.value)}
            placeholder={isHe ? '"כל פרויקט הוא הזדמנות לבנות משהו שיעמוד לדורות."' : '"Every project is an opportunity to build something that stands for generations."'}
            dir={isHe ? 'rtl' : 'ltr'}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label style={{ ...lbl, fontSize: '0.8rem', marginBottom: 10 }}>
            {isHe ? 'תוכן הסקשן (עברית)' : 'Section content (English)'}
          </label>
          <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: '#9ab0a0', marginBottom: 8 }}>
            {isHe ? 'כל פסקה בשורה נפרדת. שורה ריקה בין פסקאות יוצרת הפרדה ויזואלית.' : 'Each paragraph on a separate line. A blank line between paragraphs creates a visual separation.'}
          </p>
          <textarea
            style={{ ...inp, height: 380, resize: 'vertical', lineHeight: 1.8, direction: isHe ? 'rtl' : 'ltr' }}
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder={isHe ? 'הזן את תוכן הסקשן כאן...' : 'Enter section content here...'}
            dir={isHe ? 'rtl' : 'ltr'}
          />
          <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', color: '#9ab0a0', marginTop: 6 }}>
            {(body.split(/\n{2,}/).filter(p => p.trim())).length} {isHe ? 'פסקאות' : 'paragraphs'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button style={{ ...btn('primary'), padding: '11px 32px', fontSize: '0.88rem' }} onClick={handleSave}>
            שמור שינויים (עברית + English)
          </button>
          {saved && (
            <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', color: '#3e6b4e', display: 'flex', alignItems: 'center', gap: 6 }}>
              ✓ נשמר בהצלחה — האתר מתעדכן אוטומטית
            </span>
          )}
        </div>
      </div>

      <div style={{ ...card, background: '#f0f8f2', border: '1px solid #a7c4b0' }}>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.8rem', color: '#3e6b4e', marginBottom: 10, fontWeight: 600 }}>
          {isHe ? 'תצוגה מקדימה של הפסקאות:' : 'Paragraph preview:'}
        </p>
        {body.split(/\n{2,}/).filter(p => p.trim()).map((p, i) => (
          <p key={i} style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.85rem', color: '#2a4a35', lineHeight: 1.8, marginBottom: 10, paddingBottom: 10, borderBottom: i < body.split(/\n{2,}/).filter(t => t.trim()).length - 1 ? '1px solid rgba(62,107,78,0.12)' : 'none', direction: isHe ? 'rtl' : 'ltr' }}>
            {p.trim()}
          </p>
        ))}
      </div>
    </div>
  )
}

// ── Media Tab ────────────────────────────────────────────────────
const SYSTEM_DEFAULTS = {
  heroVideoUrl:    'https://youtu.be/19Pz3_9RUWE',
  heroVideoUrl_en: '',
  musicUrl:        'https://youtu.be/ZQe9Bf-4g2w',
}

function MediaTab() {
  const current = getData().media || {}
  const [heroUrlHe, setHeroUrlHe] = useState(current.heroVideoUrl    || SYSTEM_DEFAULTS.heroVideoUrl)
  const [heroUrlEn, setHeroUrlEn] = useState(current.heroVideoUrl_en || SYSTEM_DEFAULTS.heroVideoUrl_en)
  const [musicUrl,  setMusicUrl]  = useState(current.musicUrl        || SYSTEM_DEFAULTS.musicUrl)
  const [saved,     setSaved]     = useState(false)
  const [errors,    setErrors]    = useState({})

  const validate = () => {
    const e = {}
    if (heroUrlHe && !ytVideoId(heroUrlHe)) e.heroHe = 'URL לא תקין — יש להזין כתובת YouTube תקנית'
    if (heroUrlEn && !ytVideoId(heroUrlEn)) e.heroEn = 'URL לא תקין — יש להזין כתובת YouTube תקנית'
    if (musicUrl  && !ytVideoId(musicUrl))  e.music  = 'URL לא תקין — יש להזין כתובת YouTube תקנית'
    return e
  }

  const handleSave = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    saveMedia({ heroVideoUrl: heroUrlHe, heroVideoUrl_en: heroUrlEn, musicUrl })
    pushToServer()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const UrlField = ({ label, hint, value, onChange, error, placeholder, previewId }) => (
    <div style={{ ...card, marginBottom: 16 }}>
      <label style={{ ...lbl, fontSize: '0.85rem', marginBottom: 6 }}>{label}</label>
      <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: '#9ab0a0', marginBottom: 12 }}>{hint}</p>
      <input
        style={{ ...inp, direction: 'ltr', borderColor: error ? '#fca5a5' : '#d4e0d6' }}
        value={value}
        onChange={e => { onChange(e.target.value); setErrors(p => ({ ...p })) }}
        placeholder={placeholder}
        dir="ltr"
      />
      {error && <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: '#b91c1c', marginTop: 6 }}>{error}</p>}
      {previewId && (
        <div style={{ marginTop: 14, borderRadius: 8, overflow: 'hidden', aspectRatio: '16/9', background: '#000' }}>
          <iframe
            src={`https://www.youtube.com/embed/${previewId}?autoplay=0&controls=1&modestbranding=1`}
            style={{ width: '100%', height: '100%', border: 'none' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={label}
          />
        </div>
      )}
    </div>
  )

  const heroIdHe = ytVideoId(heroUrlHe)
  const heroIdEn = ytVideoId(heroUrlEn)
  const musicId  = ytVideoId(musicUrl)

  return (
    <div>
      <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 8 }}>הגדרות מדיה</h2>
      <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', color: '#9ab0a0', marginBottom: 28 }}>
        הוידאו והמוזיקה מנוגנים ישירות מ-YouTube — ללא עומס על השרת.
      </p>

      <UrlField
        label="🎬 Hero Video (עברית)"
        hint="הווידאו שמוצג ברקע כאשר האתר במצב עברית. הזן כתובת YouTube."
        value={heroUrlHe}
        onChange={setHeroUrlHe}
        error={errors.heroHe}
        placeholder="https://www.youtube.com/watch?v=..."
        previewId={heroIdHe}
      />

      <UrlField
        label="🎬 Hero Video (English)"
        hint="The video displayed when the site is in English mode. Enter a YouTube URL."
        value={heroUrlEn}
        onChange={setHeroUrlEn}
        error={errors.heroEn}
        placeholder="https://www.youtube.com/watch?v=..."
        previewId={heroIdEn}
      />

      <UrlField
        label="🎵 Background Music URL"
        hint="המוזיקה שמנוגנת ברקע האתר — זהה לשתי השפות."
        value={musicUrl}
        onChange={setMusicUrl}
        error={errors.music}
        placeholder="https://www.youtube.com/watch?v=..."
        previewId={musicId}
      />

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 8 }}>
        <button style={{ ...btn('primary'), padding: '11px 32px', fontSize: '0.88rem' }} onClick={handleSave}>
          שמור הגדרות
        </button>
        <button style={{ ...btn('ghost'), padding: '11px 24px', fontSize: '0.82rem' }} onClick={() => {
          setHeroUrlHe(SYSTEM_DEFAULTS.heroVideoUrl)
          setHeroUrlEn(SYSTEM_DEFAULTS.heroVideoUrl_en)
          setMusicUrl(SYSTEM_DEFAULTS.musicUrl)
          saveMedia(SYSTEM_DEFAULTS)
          pushToServer()
          setSaved(true)
          setTimeout(() => setSaved(false), 3000)
        }}>
          ↺ אפס לברירות מחדל
        </button>
        {saved && (
          <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', color: '#3e6b4e', display: 'flex', alignItems: 'center', gap: 6 }}>
            ✓ נשמר — האתר מתעדכן אוטומטית
          </span>
        )}
      </div>

      <div style={{ ...card, background: '#f0f8f2', border: '1px solid #a7c4b0', marginTop: 20 }}>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.78rem', fontWeight: 600, color: '#3e6b4e', marginBottom: 8 }}>
          ⚙️ ברירות מחדל קבועות של המערכת
        </p>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: '#3e6b4e', lineHeight: 2, direction: 'ltr', textAlign: 'left' }}>
          <strong>Video HE default:</strong> {SYSTEM_DEFAULTS.heroVideoUrl}<br />
          <strong>Video EN default:</strong> (none — set in admin)<br />
          <strong>Music default:</strong> {SYSTEM_DEFAULTS.musicUrl}
        </p>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.72rem', color: '#5a8a6a', marginTop: 8, lineHeight: 1.7 }}>
          ערכים אלו הם ה-fallback הקבוע של המערכת. גם לאחר restart, reset או redeploy — האתר יחזור אוטומטית לברירות מחדל אלו אם לא נשמר URL אחר.
        </p>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.75rem', color: '#3e6b4e', marginTop: 10, lineHeight: 1.8 }}>
          <strong>Hero Video HE פעיל:</strong> {heroIdHe ? `✓ ID: ${heroIdHe}` : '—'}<br />
          <strong>Hero Video EN פעיל:</strong> {heroIdEn ? `✓ ID: ${heroIdEn}` : '— (fallback to HE)'}<br />
          <strong>Music פעיל:</strong> {musicId ? `✓ ID: ${musicId}` : '—'}
        </p>
      </div>
    </div>
  )
}

// ── Social Tab ───────────────────────────────────────────────────
const SOCIAL_PLATFORMS = [
  { id: 'tiktok',    label: 'TikTok',    placeholder: 'https://www.tiktok.com/@...' },
  { id: 'instagram', label: 'Instagram', placeholder: 'https://www.instagram.com/...' },
  { id: 'facebook',  label: 'Facebook',  placeholder: 'https://www.facebook.com/...' },
]

function SocialTab() {
  const [social, setSocial] = useState(() => getData().social || {})
  const [saved, setSaved]   = useState(false)

  const update = (platform, field, value) => {
    setSocial(prev => ({ ...prev, [platform]: { ...prev[platform], [field]: value } }))
  }

  const handleSave = () => {
    saveSocial(social)
    pushToServer()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div>
      <h2 style={{ ...secTtl, fontSize: '1.2rem', marginBottom: 8 }}>סושיאל מדיה</h2>
      <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', color: '#9ab0a0', marginBottom: 28 }}>
        ניהול אייקוני הסושיאל מדיה בפוטר. אייקון יוצג רק אם הוא מופעל ויש לו קישור תקין.
      </p>

      {SOCIAL_PLATFORMS.map(({ id, label, placeholder }) => {
        const item = social[id] || { url: '', visible: false }
        return (
          <div key={id} style={{ ...card, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <p style={{ ...secTtl, marginBottom: 0 }}>{label}</p>
              {/* Toggle */}
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <div
                  onClick={() => update(id, 'visible', !item.visible)}
                  style={{
                    width: 44, height: 24, borderRadius: 12, position: 'relative', cursor: 'pointer',
                    background: item.visible ? '#3e6b4e' : '#d4e0d6',
                    transition: 'background 0.25s ease',
                    flexShrink: 0,
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 3, borderRadius: '50%',
                    width: 18, height: 18, background: '#fff',
                    transition: 'right 0.25s ease, left 0.25s ease',
                    right: item.visible ? 3 : undefined,
                    left:  item.visible ? undefined : 3,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
                  }} />
                </div>
                <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.78rem', color: item.visible ? '#3e6b4e' : '#9ab0a0', fontWeight: 500 }}>
                  {item.visible ? 'מוצג באתר' : 'מוסתר'}
                </span>
              </label>
            </div>
            <label style={lbl}>קישור לעמוד</label>
            <input
              style={{ ...inp, direction: 'ltr', opacity: item.visible ? 1 : 0.55 }}
              value={item.url || ''}
              onChange={e => update(id, 'url', e.target.value)}
              placeholder={placeholder}
              dir="ltr"
            />
          </div>
        )
      })}

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8 }}>
        <button style={{ ...btn('primary'), padding: '11px 32px', fontSize: '0.88rem' }} onClick={handleSave}>
          שמור הגדרות
        </button>
        {saved && (
          <span style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.82rem', color: '#3e6b4e' }}>
            ✓ נשמר — האתר מתעדכן אוטומטית
          </span>
        )}
      </div>

      <div style={{ ...card, background: '#f0f8f2', border: '1px solid #a7c4b0', marginTop: 20 }}>
        <p style={{ fontFamily: 'Heebo, sans-serif', fontSize: '0.8rem', color: '#3e6b4e', lineHeight: 1.9 }}>
          ✓ אייקון יופיע בפוטר רק אם הוא מסומן כ"מוצג" ויש לו קישור.<br />
          ✓ לחיצה על האייקון תפתח את הקישור בטאב חדש.
        </p>
      </div>
    </div>
  )
}

// ── Main Admin ───────────────────────────────────────────────────
export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn)
  const [tab, setTab] = useState('leads')
  // Use lightweight unread-only hook — NOT useSiteData() — so that leads/contacts
  // changes don't cause a full Admin re-render that would remount ContactsTab
  const unreadCount = useUnreadCount()

  // Verify session against server on mount (catches expired/invalid cookies)
  useEffect(() => {
    checkAdminSession().then(valid => {
      if (!valid) setLoggedIn(false)
    })
  }, [])

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />

  const tabs = [
    { id: 'leads',    label: `פניות${unreadCount > 0 ? ` (${unreadCount})` : ''}` },
    { id: 'contacts', label: 'פרטי קשר' },
    { id: 'projects', label: 'פרויקטים' },
    { id: 'about',    label: 'אודות' },
    { id: 'media',    label: 'מדיה' },
    { id: 'social',   label: 'סושיאל מדיה' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f3f7f4', direction: 'rtl', fontFamily: 'Heebo, sans-serif' }}>

      {/* Top bar */}
      <div className="admin-topbar" style={{ background: '#0a100c', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <img src="/logo.png" alt="בראשית" className="admin-topbar-logo" style={{ height: 58, width: 'auto', filter: 'brightness(0) invert(1)', opacity: 0.95 }} />
          <div className="admin-topbar-divider" style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.12)' }} />
          <span className="admin-topbar-title" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>ממשק ניהול</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {unreadCount > 0 && (
            <span className="admin-topbar-badge" style={{ background: '#3e6b4e', color: '#fff', fontFamily: 'Heebo, sans-serif', fontSize: '0.7rem', fontWeight: 600, borderRadius: 100, padding: '3px 10px' }}>
              🔔 {unreadCount} פניות חדשות
            </span>
          )}
          <a href="/" className="admin-topbar-link" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', textDecoration: 'none', padding: '6px 12px', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 6 }}>← לאתר</a>
          <button onClick={async () => { await adminLogout(); setLoggedIn(false) }} className="admin-topbar-logout" style={{ background: 'none', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 6, padding: '6px 14px', color: 'rgba(255,255,255,0.45)', cursor: 'pointer', fontSize: '0.75rem' }}>יציאה</button>
        </div>
      </div>

      <div className="admin-content" style={{ maxWidth: 920, margin: '0 auto', padding: '32px 24px' }}>
        {/* Tabs */}
        <div className="admin-tabs" style={{ display: 'flex', gap: 8, marginBottom: 32, background: '#fff', borderRadius: 10, padding: 6, border: '1px solid #e8ede9', width: 'fit-content', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              fontFamily: 'Heebo, sans-serif', fontWeight: tab === t.id ? 600 : 400,
              fontSize: '0.85rem', cursor: 'pointer', padding: '9px 22px', borderRadius: 7,
              border: 'none', transition: 'all 0.2s',
              background: tab === t.id ? '#3e6b4e' : 'transparent',
              color: tab === t.id ? '#fff' : '#4a6652',
              whiteSpace: 'nowrap',
            }}>{t.label}</button>
          ))}
        </div>

        {tab === 'leads'    && <LeadsTab />}
        {tab === 'contacts' && <ContactsTab />}
        {tab === 'projects' && <ProjectsTab />}
        {tab === 'about'    && <AboutTab />}
        {tab === 'media'    && <MediaTab />}
        {tab === 'social'   && <SocialTab />}
      </div>

      <style>{`
        @media (max-width: 768px) {
          /* Top bar */
          .admin-topbar { padding: 0 16px !important; height: 60px !important; }
          .admin-topbar-logo { height: 42px !important; }
          .admin-topbar-divider { display: none !important; }
          .admin-topbar-title { display: none !important; }
          .admin-topbar-badge { display: none !important; }
          .admin-topbar-link { font-size: 0.7rem !important; padding: 5px 10px !important; }
          .admin-topbar-logout { font-size: 0.7rem !important; padding: 5px 10px !important; }

          /* Content area */
          .admin-content { padding: 16px 12px !important; }

          /* Tabs — horizontal scroll strip */
          .admin-tabs {
            width: 100% !important;
            overflow-x: auto !important;
            scrollbar-width: none !important;
            -webkit-overflow-scrolling: touch !important;
            gap: 4px !important;
            padding: 4px !important;
            margin-bottom: 20px !important;
            box-sizing: border-box !important;
          }
          .admin-tabs::-webkit-scrollbar { display: none !important; }
          .admin-tabs button { padding: 8px 14px !important; font-size: 0.78rem !important; }

          /* Cards */
          .admin-content > div > div[style*="border"] {
            padding: 16px 14px !important;
          }

          /* Contact item rows — stack inputs vertically */
          .admin-contact-row-inputs { flex-direction: column !important; }
          .admin-contact-row-inputs input { flex: none !important; width: 100% !important; }

          /* 2-col grids → single col */
          .admin-2col { grid-template-columns: 1fr !important; }

          /* Project card row */
          .admin-project-row { flex-wrap: wrap !important; }
          .admin-project-row-actions { width: 100% !important; justify-content: flex-end !important; }

          /* Lead cards */
          .admin-lead-header { flex-direction: column !important; align-items: flex-start !important; }
          .admin-lead-actions { flex-wrap: wrap !important; }

          /* Buttons full-width in forms */
          .admin-form-actions { flex-wrap: wrap !important; }
        }
      `}</style>
    </div>
  )
}
