import { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowLeft } from 'lucide-react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4'

const NAV_LINKS = ['About Us', 'Programs', 'Reviews', 'FAQ', 'Contacts']

export default function TinyTrails() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scaleY, setScaleY] = useState(1)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const calcScale = () => {
      if (!textRef.current) return
      const h = textRef.current.offsetHeight
      if (h > 0) {
        setScaleY((window.innerHeight / h) * 1.4)
      }
    }
    calcScale()
    window.addEventListener('resize', calcScale)
    return () => window.removeEventListener('resize', calcScale)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <div
      className="w-full h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(to bottom, #FF8233, #FDAC55)' }}
    >
      {/* Background 404 Text */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        style={{
          opacity: 0.8,
          maskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
        }}
      >
        <div
          ref={textRef}
          className="text-white font-black leading-none tracking-tighter whitespace-nowrap"
          style={{
            fontSize: 'clamp(200px, 48vw, 800px)',
            transform: `scale(1.15, ${scaleY})`,
          }}
        >
          404
        </div>
        <div
          className="absolute rounded-full bg-white"
          style={{
            height: 'clamp(22vh, 50vh, 50vh)',
            width: 'clamp(120px, 20vw, 400px)',
            transform: `scaleY(${scaleY})`,
            transformOrigin: 'center',
          }}
        />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 sm:py-5">
        <div className="flex items-center">
          <div className="grid grid-cols-2 gap-0.5">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
          </div>
          <span className="text-white font-bold text-lg sm:text-xl ml-1">TinyTrails</span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className="px-4 py-1.5 text-sm font-medium rounded-full bg-white transition-opacity hover:opacity-90"
              style={{ color: '#F16524' }}
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-white transition-opacity hover:opacity-90"
          style={{ background: '#F16524' }}
        >
          <Menu className="w-4 h-4" />
          <span className="text-sm font-medium hidden sm:inline">Menu</span>
        </button>
      </nav>

      {/* Center Video */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ marginTop: 'calc(-6vh - 40px)' }}>
        <div className="w-[120vw] h-[85vh] sm:w-[70vw] sm:h-[70vh] md:w-[62vw] md:h-[78vh]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain pointer-events-none mix-blend-darken"
            src={VIDEO_URL}
          />
        </div>
      </div>

      {/* Bottom Content */}
      <div className="relative z-30 mt-auto pb-8 sm:pb-16 flex flex-col items-center text-center px-4">
        <h1 className="text-white text-lg sm:text-xl md:text-2xl font-medium mb-3 sm:mb-4">
          Oops, something went wrong!
        </h1>
        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full text-white font-semibold text-sm sm:text-base hover:scale-105 hover:shadow-lg transition-all"
          style={{ background: '#F16524' }}
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Back to Home
        </a>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-50"
        style={{
          visibility: menuOpen ? 'visible' : 'hidden',
          transition: 'visibility 500ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          style={{
            opacity: menuOpen ? 1 : 0,
            transition: 'opacity 500ms cubic-bezier(0.16,1,0.3,1)',
          }}
        />

        {/* Panel */}
        <div
          className="absolute top-0 right-0 h-full w-full sm:w-[380px]"
          style={{
            transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)',
            background: 'linear-gradient(135deg, #FF6B1A 0%, #FF9642 100%)',
          }}
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between px-6 py-5">
            <div className="flex items-center">
              <div className="grid grid-cols-2 gap-0.5">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
              </div>
              <span className="text-white font-bold text-lg sm:text-xl ml-1">TinyTrails</span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col gap-2 px-6 py-4">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMenuOpen(false)}
                className="px-6 py-4 text-lg font-semibold text-white rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300"
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
                  transition: menuOpen
                    ? `all 300ms cubic-bezier(0.16,1,0.3,1) ${150 + i * 60}ms`
                    : 'all 300ms cubic-bezier(0.16,1,0.3,1) 0ms',
                }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className="absolute bottom-0 left-0 right-0 p-6"
            style={{
              opacity: menuOpen ? 1 : 0,
              transition: menuOpen
                ? 'opacity 400ms ease 450ms'
                : 'opacity 300ms ease 0ms',
            }}
          >
            <a
              href="/"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-white font-semibold text-base transition-transform hover:scale-[1.02]"
              style={{ color: '#F16524' }}
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
