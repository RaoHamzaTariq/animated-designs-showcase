import { useState, useRef, useEffect } from 'react'
import { ArrowRight, Play } from 'lucide-react'

const NAV_ITEMS = ['Projects', 'Expertise', 'Studio', 'Insights', 'Reach Out']

export default function Atelier() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (menuOpen) {
      const t = setTimeout(() => setMounted(true), 10)
      return () => clearTimeout(t)
    } else {
      setMounted(false)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [menuOpen])

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Video */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204103_f607742e-09da-4cf5-bb06-4e67b0a531de.mp4" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-6 md:px-12 lg:px-16 py-5 md:py-6">
          <div className="flex items-center gap-8 lg:gap-12">
            <span className="text-white font-semibold text-lg tracking-tight select-none" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
              Atelier
            </span>
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.slice(0, 4).map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white/80 hover:text-white text-sm font-light transition-colors duration-200 no-underline"
                  style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#reach-out"
              className="hidden md:inline text-white/80 hover:text-white text-sm font-light transition-colors no-underline"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Reach Out
            </a>
            <button className="hidden md:inline-block bg-white text-black rounded-full px-5 py-2 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer border-none">
              Let's Talk
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden cursor-pointer bg-transparent border-none p-2"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col items-end gap-[5px]" style={{ width: 24 }}>
                <span
                  className="h-[2px] rounded-full bg-white transition-all duration-500"
                  style={{
                    width: 24,
                    transformOrigin: 'center',
                    transform: menuOpen ? 'rotate(45deg) translateY(5px)' : 'rotate(0)',
                    transitionTimingFunction: menuOpen ? 'cubic-bezier(0.76,0,0.24,1)' : 'cubic-bezier(0.76,0,0.24,1)',
                  }}
                />
                <span
                  className="h-[2px] rounded-full bg-white transition-all duration-500"
                  style={{
                    width: menuOpen ? 0 : 16,
                    opacity: menuOpen ? 0 : 1,
                    transitionTimingFunction: 'cubic-bezier(0.76,0,0.24,1)',
                  }}
                />
                <span
                  className="h-[2px] rounded-full bg-white transition-all duration-500"
                  style={{
                    width: 24,
                    transformOrigin: 'center',
                    transform: menuOpen ? 'rotate(-45deg) translateY(-5px)' : 'rotate(0)',
                    transitionTimingFunction: menuOpen ? 'cubic-bezier(0.76,0,0.24,1)' : 'cubic-bezier(0.76,0,0.24,1)',
                  }}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          ref={menuRef}
          className="fixed inset-0 z-50 md:hidden flex flex-col bg-black/90 backdrop-blur-xl transition-all duration-700"
          style={{
            opacity: menuOpen ? 1 : 0,
            pointerEvents: menuOpen ? 'auto' : 'none',
            transitionTimingFunction: 'cubic-bezier(0.76,0,0.24,1)',
          }}
        >
          <nav className="flex items-center justify-between px-6 py-5">
            <span className="text-white font-semibold text-lg tracking-tight select-none">Atelier</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer bg-transparent border-none p-2"
              aria-label="Close menu"
            >
              <div className="relative" style={{ width: 24, height: 24 }}>
                <span
                  className="absolute h-[2px] w-6 rounded-full bg-white"
                  style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(45deg)' }}
                />
                <span
                  className="absolute h-[2px] w-6 rounded-full bg-white"
                  style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-45deg)' }}
                />
              </div>
            </button>
          </nav>

          <div className="flex-1 flex flex-col justify-center px-6">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMenuOpen(false)}
                className="block text-white border-b border-white/10 py-4 transition-all duration-700 no-underline"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 'clamp(2.25rem, 5vw, 3rem)',
                  transform: mounted ? 'translateY(0)' : 'translateY(32px)',
                  opacity: mounted ? 1 : 0,
                  transitionDelay: `${150 + i * 80}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.76,0,0.24,1)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.paddingLeft = '16px')}
                onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = '0')}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="px-6 pb-10">
            <button
              className="w-full bg-white text-black rounded-full py-4 text-sm font-medium transition-all duration-700 cursor-pointer border-none"
              style={{
                opacity: mounted ? 1 : 0,
                transitionDelay: '550ms',
                transitionTimingFunction: 'cubic-bezier(0.76,0,0.24,1)',
              }}
            >
              Let's Talk
            </button>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col items-center justify-start pt-4 sm:pt-6 md:pt-8 lg:pt-10 px-6 text-center">
          <h1
            className="text-white leading-[1.1] max-w-5xl"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: 'clamp(1.875rem, 6vw, 4.5rem)',
            }}
          >
            UX <em className="italic not-italic" style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>and</em> APP
            <br />
            DESIGN <em className="italic not-italic" style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>for</em> BOLD
            <br />
            VENTURES
          </h1>

          <p
            className="mt-4 md:mt-5 text-white/70 text-sm md:text-base font-light max-w-md leading-relaxed"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            We shape digital products that define brands
            <br className="hidden sm:block" />
            and unlock exponential growth.
          </p>

          <div className="mt-5 md:mt-6 flex flex-col sm:flex-row items-center gap-4">
            <button className="group bg-white text-black rounded-full px-7 py-3 text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer border-none">
              See Cases
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button className="bg-transparent border border-white/40 text-white rounded-full px-7 py-3 text-sm font-medium flex items-center gap-2 hover:bg-white/10 hover:border-white/60 transition-all cursor-pointer">
              <Play size={16} fill="white" />
              Watch Reel
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
