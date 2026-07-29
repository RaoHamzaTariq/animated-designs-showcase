import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4'

function FadeIn({ children, delay = 0, duration = 1000 }: { children: ReactNode; delay?: number; duration?: number }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className="transition-opacity"
      style={{ transitionDuration: `${duration}ms`, opacity: visible ? 1 : 0 }}
    >
      {children}
    </div>
  )
}

function AnimatedHeading({ text, delay = 200 }: { text: string; delay?: number }) {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  const lines = text.split('\n')
  const charDelay = 30

  return (
    <h1 className="font-normal mb-4" style={{ letterSpacing: '-0.04em' }}>
      {lines.map((line, lineIndex) => {
        const prevLineLength = lines.slice(0, lineIndex).reduce((sum, l) => sum + l.length, 0)
        return (
          <span key={lineIndex} className="block">
            {line.split('').map((char, charIndex) => {
              const totalIndex = prevLineLength + charIndex
              const transitionDelay = started ? `${totalIndex * charDelay}ms` : '0ms'
              return (
                <span
                  key={charIndex}
                  className="inline-block"
                  style={{
                    opacity: started ? 1 : 0,
                    transform: started ? 'translateX(0)' : 'translateX(-18px)',
                    transition: `opacity 500ms ease-out ${transitionDelay}, transform 500ms ease-out ${transitionDelay}`,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              )
            })}
          </span>
        )
      })}
    </h1>
  )
}

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Investing', href: '#investing' },
  { label: 'Building', href: '#building' },
  { label: 'Advisory', href: '#advisory' },
]

export default function Vex() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Background Video — NO overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
        src={VIDEO_URL}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Back to Home */}
        <Link
          to="/"
          className="fixed top-6 left-6 md:left-12 lg:left-16 z-[60] flex items-center gap-2 text-white/50 hover:text-white text-xs tracking-wide transition-colors duration-200"
        >
          All Designs
        </Link>

        {/* Navbar */}
        <div className="px-6 md:px-12 lg:px-16 pt-6">
          <div className="vex-glass rounded-xl px-4 py-2 flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="text-2xl font-semibold tracking-tight">VEX</a>

            {/* Center Links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(link => (
                <a key={link.label} href={link.href} className="text-sm text-white/80 hover:text-gray-300 transition-colors duration-200">
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <a href="#" className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
              Start a Chat
            </a>
          </div>
        </div>

        {/* Hero Content — Bottom of viewport */}
        <div className="flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 lg:pb-16">
          <div className="lg:grid lg:grid-cols-2 lg:items-end gap-8">
            {/* Left Column — Main content */}
            <div>
              <div className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white">
                <AnimatedHeading text="Shaping tomorrow\nwith vision and action." />
              </div>

              <FadeIn delay={800} duration={1000}>
                <p className="text-base md:text-lg text-gray-300 mb-5">
                  We back visionaries and craft ventures that define what comes next.
                </p>
              </FadeIn>

              <FadeIn delay={1200} duration={1000}>
                <div className="flex flex-wrap gap-4">
                  <a href="#" className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
                    Start a Chat
                  </a>
                  <a href="#" className="vex-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-all duration-200">
                    Explore Now
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Right Column — Tag */}
            <FadeIn delay={1400} duration={1000}>
              <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
                <div className="vex-glass border border-white/20 px-6 py-3 rounded-xl">
                  <span className="text-lg md:text-xl lg:text-2xl font-light">Investing. Building. Advisory.</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  )
}
