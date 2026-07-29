import { useState, useEffect, useRef, useCallback } from 'react'
import { useTypewriter } from './useTypewriter'

const SENSITIVITY = 0.8

const NAV_LINKS = ['Labs', 'Studio', 'Openings', 'Shop']
const PILL_LABELS = ['Pitch us an idea', 'Come work here', 'Send a brief hello', 'See how we operate']

const COPY_ICON = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

export default function Mainframe() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const prevXRef = useRef(0)
  const targetTimeRef = useRef(0)
  const seekingRef = useRef(false)
  const readyRef = useRef(false)

  const [menuOpen, setMenuOpen] = useState(false)
  const [pillsVisible, setPillsVisible] = useState(false)

  const { displayed, done } = useTypewriter(
    'Glad you stopped in. Good taste tends to find us. Now, what are we building?',
    38,
    600,
  )

  useEffect(() => {
    const timer = setTimeout(() => setPillsVisible(true), 400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onReady = () => {
      readyRef.current = true
      video.currentTime = video.duration * 0.4
      video.play()
    }
    video.addEventListener('loadedmetadata', onReady)
    return () => video.removeEventListener('loadedmetadata', onReady)
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const video = videoRef.current
    if (!video || !video.duration) return

    const delta = e.clientX - prevXRef.current
    prevXRef.current = e.clientX

    const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration
    targetTimeRef.current = Math.max(0, Math.min(video.duration, targetTimeRef.current + offset))

    if (!seekingRef.current) {
      seekingRef.current = true
      video.currentTime = targetTimeRef.current
    }
  }, [])

  const handleSeeked = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.01) {
      video.currentTime = targetTimeRef.current
    } else {
      seekingRef.current = false
    }
  }, [])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText('hello@mainframe.co')
  }, [])

  return (
    <div
      className="relative h-screen w-full overflow-hidden"
      style={{
        fontFamily: 'var(--font-body)',
        backgroundColor: '#f5f3ef',
      }}
    >
      {/* Video BG */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        className="fixed inset-0 z-0 w-full h-full object-cover"
        style={{ objectPosition: '70% center' }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4"
      />

      {/* Mouse scrub */}
      <div
        className="fixed inset-0 z-[1]"
        onMouseEnter={(e) => { prevXRef.current = e.clientX }}
        onMouseMove={handleMouseMove}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-10 px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3" style={{ fontFamily: 'var(--font-heading)' }}>
          <span className="text-[21px] sm:text-[26px] tracking-tight text-black select-none">Mainframe&reg;</span>
          <span className="text-[25px] sm:text-[30px] text-black select-none" style={{ letterSpacing: '-0.02em' }}>✳︎</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-0 text-[23px] text-black">
          {NAV_LINKS.map((link, i) => (
            <span key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="hover:opacity-60 transition-opacity no-underline text-inherit"
              >
                {link}
              </a>
              {i < NAV_LINKS.length - 1 && <span className="mx-0">, </span>}
            </span>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#get-in-touch"
          className="hidden md:inline text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity no-underline"
        >
          Get in touch
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] items-center justify-center cursor-pointer bg-transparent border-none p-2"
          aria-label="Toggle menu"
        >
          <span
            className="w-6 h-[2px] bg-black transition-all duration-300"
            style={{
              transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none',
            }}
          />
          <span
            className="w-6 h-[2px] bg-black transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="w-6 h-[2px] bg-black transition-all duration-300"
            style={{
              transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm flex flex-col items-start justify-center px-8 gap-8 transition-opacity duration-300 md:hidden"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none' as React.CSSProperties['pointerEvents'],
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-[32px] font-medium text-black no-underline hover:opacity-60 transition-opacity"
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
        <a
          href="#get-in-touch"
          className="text-[32px] font-medium text-black underline underline-offset-4 no-underline hover:opacity-60 transition-opacity"
          onClick={() => setMenuOpen(false)}
        >
          Get in touch
        </a>
      </div>

      {/* Hero */}
      <section className="relative z-[1] h-screen flex flex-col md:justify-center justify-end pb-12 md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden">
        <div className="max-w-xl relative z-10">
          {/* Blurred intro */}
          <div
            className="pointer-events-none select-none mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(18px, 4vw, 26px)',
              lineHeight: 1.3,
              fontWeight: 400,
              color: '#000',
              filter: 'blur(4px)',
            }}
          >
            Hey there, meet A.R.I.A,<br />
            Mainframe's Adaptive Response Interface Agent
          </div>

          {/* Typewriter */}
          <p
            className="mb-5 sm:mb-6 text-black"
            style={{
              fontSize: 'clamp(18px, 4vw, 26px)',
              lineHeight: 1.35,
              fontWeight: 400,
              minHeight: 54,
            }}
          >
            {displayed}
            {!done && (
              <span
                className="inline-block w-[2px] align-middle ml-[2px]"
                style={{
                  height: '1.1em',
                  backgroundColor: '#000',
                  animation: 'blink 1s step-end infinite',
                }}
              />
            )}
          </p>

          {/* Action pills */}
          <div
            className="flex flex-wrap gap-y-1"
            style={{
              opacity: pillsVisible ? 1 : 0,
              transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            {PILL_LABELS.map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] no-underline whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
              >
                {label}
              </a>
            ))}
            <button
              onClick={handleCopy}
              title="Copy email"
              className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] gap-2 sm:gap-3 whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
            >
              <span>Reach us: <span className="underline underline-offset-1">hello@mainframe.co</span></span>
              {COPY_ICON}
            </button>
          </div>
        </div>
      </section>

      {/* Cursor blink keyframes */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
