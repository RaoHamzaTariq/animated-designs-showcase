import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4'
const FADE_DURATION = 0.5

const NAV_ITEMS = [
  { label: 'Home', href: '#', active: true },
  { label: 'Studio', href: '#studio' },
  { label: 'About', href: '#about' },
  { label: 'Journal', href: '#journal' },
  { label: 'Reach Us', href: '#contact' },
]

function useVideoFadeLoop(src: string) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [opacity, setOpacity] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.src = src
    video.load()

    const checkTime = () => {
      if (!video || video.paused || video.ended) return

      const { currentTime, duration } = video
      if (duration > 0) {
        if (currentTime < FADE_DURATION) {
          setOpacity(currentTime / FADE_DURATION)
        } else if (currentTime > duration - FADE_DURATION) {
          setOpacity((duration - currentTime) / FADE_DURATION)
        } else {
          setOpacity(1)
        }
      }

      rafRef.current = requestAnimationFrame(checkTime)
    }

    const onPlay = () => {
      rafRef.current = requestAnimationFrame(checkTime)
    }

    const onEnded = () => {
      setOpacity(0)
      cancelAnimationFrame(rafRef.current)
      setTimeout(() => {
        if (video) {
          video.currentTime = 0
          video.play()
        }
      }, 100)
    }

    video.addEventListener('play', onPlay)
    video.addEventListener('ended', onEnded)

    video.play().catch(() => {})

    return () => {
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener('play', onPlay)
      video.removeEventListener('ended', onEnded)
    }
  }, [src])

  return { videoRef, opacity }
}

export default function Aethera() {
  const { videoRef, opacity } = useVideoFadeLoop(VIDEO_URL)

  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{ background: '#FFFFFF', fontFamily: "'Inter', sans-serif" }}>
      {/* Back to Home */}
      <Link
        to="/"
        className="fixed top-6 left-8 z-[60] flex items-center gap-2 text-black/40 hover:text-black text-xs tracking-wide transition-colors duration-200"
      >
        All Designs
      </Link>

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute w-full object-cover"
        style={{
          top: '300px',
          inset: 'auto 0 0 0',
          height: 'calc(100% - 300px)',
          opacity,
          transition: 'opacity 0.05s linear',
          zIndex: 0,
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #FFFFFF 0%, transparent 30%, transparent 70%, #FFFFFF 100%)',
          zIndex: 1,
        }}
      />

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <a href="#" className="text-3xl tracking-tight" style={{ fontFamily: "'Instrument Serif', serif", color: '#000000' }}>
          Aethera<sup className="text-sm">&reg;</sup>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm transition-colors duration-200"
              style={{ color: item.active ? '#000000' : '#6F6F6F' }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#"
          className="rounded-full px-6 py-2.5 text-sm text-white hover:scale-[1.03] transition-transform duration-200"
          style={{ background: '#000000' }}
        >
          Begin Journey
        </a>
      </nav>

      {/* Hero Section */}
      <section
        className="relative z-10 flex flex-col items-center justify-center text-center px-6"
        style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '10rem' }}
      >
        <h1
          className="text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal animate-fade-rise"
          style={{
            fontFamily: "'Instrument Serif', serif",
            lineHeight: 0.95,
            letterSpacing: '-2.46px',
            color: '#000000',
          }}
        >
          Beyond <span style={{ color: '#6F6F6F', fontStyle: 'italic' }}>silence,</span> we build{' '}
          <span style={{ color: '#6F6F6F', fontStyle: 'italic' }}>the eternal.</span>
        </h1>

        <p
          className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay"
          style={{ color: '#6F6F6F' }}
        >
          Building platforms for brilliant minds, fearless makers, and thoughtful souls.
          Through the noise, we craft digital havens for deep work and pure flows.
        </p>

        <a
          href="#"
          className="rounded-full px-14 py-5 text-base mt-12 text-white hover:scale-[1.03] transition-transform duration-200 animate-fade-rise-delay-2"
          style={{ background: '#000000' }}
        >
          Begin Journey
        </a>
      </section>
    </div>
  )
}
