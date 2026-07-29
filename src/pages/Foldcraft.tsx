import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4'

const NAV_LINKS = ['Home', 'Projects', 'Studio', 'Reach Us']

export default function Foldcraft() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-geist">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '70% center' }}
        src={VIDEO_URL}
      />

      {/* Navbar */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        <div className="flex items-center gap-8">
          <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Foldcraft
          </span>
          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm text-white/80 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Desktop CTA */}
        <button className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black hover:scale-105 transition-transform md:block">
          Let's Talk
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden active:scale-90 transition-transform"
        >
          <span className="absolute transition-all duration-300" style={{ transform: menuOpen ? 'rotate(90deg) scale(0)' : 'rotate(0deg) scale(1)', opacity: menuOpen ? 0 : 1 }}>
            <Menu size={22} className="text-white" />
          </span>
          <span className="absolute transition-all duration-300" style={{ transform: menuOpen ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)', opacity: menuOpen ? 1 : 0 }}>
            <X size={22} className="text-white" />
          </span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className="absolute inset-x-0 top-0 z-20 bg-black/98 backdrop-blur-xl md:hidden"
        style={{
          height: menuOpen ? '100vh' : 0,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'height 500ms cubic-bezier(0.16,1,0.3,1), opacity 500ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div
          className="flex h-full flex-col justify-center px-8"
          style={{
            transform: menuOpen ? 'translateY(0)' : 'translateY(32px)',
            opacity: menuOpen ? 1 : 0,
            transition: 'all 500ms cubic-bezier(0.16,1,0.3,1) 100ms',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setMenuOpen(false)}
              className="text-3xl font-medium text-white/90 hover:text-white py-2"
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => setMenuOpen(false)}
            className="mt-6 rounded-full bg-white px-8 py-3.5 text-base font-medium text-black hover:scale-105 transition-transform self-start"
          >
            Let's Talk
          </button>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-[calc(100vh-80px)] flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        {/* Top */}
        <div className="max-w-3xl">
          <p
            className="text-xs sm:text-sm text-white/90 mb-4 sm:mb-6"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.2s both' }}
          >
            Brand & Visual Storytelling
          </p>
          <h1
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight text-white"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.4s both' }}
          >
            Shaping visual<br />
            narratives,<br />
            one pixel at a time.
          </h1>
        </div>

        {/* Bottom */}
        <div>
          <p
            className="text-sm sm:text-base md:text-lg leading-relaxed text-white/60 max-w-sm sm:max-w-lg mb-5 sm:mb-6"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.7s both' }}
          >
            Turning vision into reality through craft, motion, and an endless pursuit of beauty.
          </p>
          <button
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium text-black hover:scale-105 transition-transform"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.9s both' }}
          >
            Explore Work
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
