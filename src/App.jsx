import { useState, useEffect, useRef } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SeoHomepage from './components/SeoHomepage'
import { useSiteData, ytVideoId } from './data/store'
import Preloader from './components/Preloader'
import SoundModal from './components/SoundModal'
import PromoPopup from './components/PromoPopup'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Advantages from './components/Advantages'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectDetail from './components/ProjectDetail'
import FloatingButtons from './components/FloatingButtons'
import Accessibility from './pages/Accessibility'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import Cookies from './pages/Cookies'
import Admin from './pages/Admin'
import KablanSheled from './pages/services/KablanSheled'
import AvodotGmar from './pages/services/AvodotGmar'
import YizamutUbinyan from './pages/services/YizamutUbinyan'
import Shikutzim from './pages/services/Shikutzim'
import NihulProyektim from './pages/services/NihulProyektim'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  const [loading, setLoading]         = useState(true)
  const [navVisible, setNavVisible]   = useState(true)
  const [scrollPct, setScrollPct]     = useState(0)
  const [cursorPos, setCursorPos]     = useState({ x: -999, y: -999 })
  const [soundOn, setSoundOn]         = useState(false)
  const [showSoundModal, setShowSoundModal] = useState(false)

  const siteData   = useSiteData()
  const musicId    = ytVideoId(siteData.media?.musicUrl) || 'ZQe9Bf-4g2w'
  const ytPlayerRef = useRef(null)   // YT.Player instance
  const ytReadyRef  = useRef(false)  // true once API + player are ready
  const pendingPlay = useRef(false)  // play requested before player ready

  useScrollReveal()

  // ── Load YouTube IFrame API once ──────────────────────────────
  useEffect(() => {
    if (window.YT && window.YT.Player) { initPlayer(); return }
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(tag)
    window.onYouTubeIframeAPIReady = initPlayer
    return () => { window.onYouTubeIframeAPIReady = null }
  }, [])

  // ── Re-create player when musicId changes ─────────────────────
  useEffect(() => {
    if (!window.YT?.Player) return
    initPlayer()
  }, [musicId]) // eslint-disable-line

  function initPlayer() {
    if (ytPlayerRef.current) {
      try { ytPlayerRef.current.destroy() } catch {}
      ytPlayerRef.current = null
    }
    ytReadyRef.current = false
    ytPlayerRef.current = new window.YT.Player('yt-music-player', {
      videoId: musicId,
      playerVars: {
        autoplay: 0, controls: 0, loop: 1, playlist: musicId,
        rel: 0, showinfo: 0, modestbranding: 1, playsinline: 1,
      },
      events: {
        onReady: (e) => {
          e.target.setVolume(18)
          ytReadyRef.current = true
          if (pendingPlay.current) { e.target.playVideo(); pendingPlay.current = false }
        },
      },
    })
  }

  const ytPlay  = () => {
    if (ytReadyRef.current) { ytPlayerRef.current?.playVideo() }
    else { pendingPlay.current = true }
  }
  const ytPause = () => {
    pendingPlay.current = false
    if (ytReadyRef.current) { ytPlayerRef.current?.pauseVideo() }
  }

  // ── "הפעל סאונד" — called from SoundModal (explicit user gesture) ──
  const handleEnableSound = () => {
    setShowSoundModal(false)
    setSoundOn(true)
    ytPlay()
  }

  // ── "המשך ללא סאונד" ──────────────────────────────────────────
  const handleSkipSound = () => {
    setShowSoundModal(false)
  }

  // ── Floating button toggle ────────────────────────────────────
  const handleToggleSound = () => {
    if (soundOn) {
      setSoundOn(false)
      ytPause()
    } else {
      setSoundOn(true)
      ytPlay()
    }
  }

  // ── After preloader: show sound modal ────────────────────────
  const handlePreloaderDone = () => {
    setLoading(false)
    setTimeout(() => setNavVisible(true), 200)
    document.body.style.overflow = 'unset'
    setTimeout(() => setShowSoundModal(true), 600)
  }

  useEffect(() => {
    if (loading) document.body.style.overflow = 'hidden'
  }, [loading])

  // ── scroll progress ───────────────────────────────────────────
  useEffect(() => {
    const fn = () => {
      const doc = document.documentElement
      setScrollPct((doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // ── cursor glow ───────────────────────────────────────────────
  useEffect(() => {
    const fn = (e) => setCursorPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  return (
    <>
      {/* Hidden YouTube music player — controlled via IFrame API */}
      <div id="yt-music-player" style={{ position: 'fixed', width: 1, height: 1, opacity: 0, pointerEvents: 'none', zIndex: -1, top: -9999 }} />

      {loading && <Preloader onComplete={handlePreloaderDone} />}
      {showSoundModal && <SoundModal onEnable={handleEnableSound} onSkip={handleSkipSound} />}
      {!loading && <PromoPopup />}

      {!loading && (
        <div className="scroll-progress">
          <div className="scroll-progress-fill" style={{ width: `${scrollPct}%` }} />
        </div>
      )}

      <div className="cursor-glow" style={{ left: cursorPos.x, top: cursorPos.y, opacity: loading ? 0 : 1 }} />


      <Routes>
        {/* ── Hebrew homepage (/) ── */}
        <Route path="/" element={
          <div style={{ position: 'relative', zIndex: 1 }}>
            <SeoHomepage />
            <Navbar visible={navVisible} soundEnabled={soundOn} onToggleSound={handleToggleSound} />
            <Hero />
            <About />
            <Marquee />
            <Advantages />
            <Projects />
            <Process />
            <Contact />
            <Footer />
          </div>
        } />

        {/* ── English homepage (/en) — same layout, lang derived from URL ── */}
        <Route path="/en" element={
          <div style={{ position: 'relative', zIndex: 1 }}>
            <SeoHomepage />
            <Navbar visible={navVisible} soundEnabled={soundOn} onToggleSound={handleToggleSound} />
            <Hero />
            <About />
            <Marquee />
            <Advantages />
            <Projects />
            <Process />
            <Contact />
            <Footer />
          </div>
        } />

        {/* ── Project detail — both language variants ── */}
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/en/project/:id" element={<ProjectDetail />} />

        {/* ── Legal & informational pages ── */}
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />

        {/* ── SEO Service Pages ── */}
        <Route path="/services/kablan-sheled" element={<KablanSheled />} />
        <Route path="/services/avodot-gmar" element={<AvodotGmar />} />
        <Route path="/services/yizamut-ubinyan" element={<YizamutUbinyan />} />
        <Route path="/services/shikutzim" element={<Shikutzim />} />
        <Route path="/services/nihul-proyektim" element={<NihulProyektim />} />

        <Route path="/adminitobereshito" element={<Admin />} />
        {/* Block all common admin paths — redirect silently to home */}
        <Route path="/admin" element={<Navigate to="/" replace />} />
        <Route path="/admin/*" element={<Navigate to="/" replace />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/admin-login" element={<Navigate to="/" replace />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/panel" element={<Navigate to="/" replace />} />
        <Route path="/wp-admin" element={<Navigate to="/" replace />} />
        <Route path="/wp-login.php" element={<Navigate to="/" replace />} />
        {/* 404 — redirect unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!loading && <FloatingButtons soundOn={soundOn} onToggleSound={handleToggleSound} />}
    </>
  )
}
