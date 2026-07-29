import { useState, useEffect } from 'react'

const NAV_LINKS = ['Device', 'Real Stories', 'Science', 'Plans', 'Reach Us']

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 256 256" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
    </svg>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* Desktop Nav */}
      <nav className="measured fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5">
        <a href="#" className="relative z-[60]">
          <Logo />
        </a>

        <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-2 py-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className="text-white/70 hover:text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <button className="hidden md:flex items-center gap-2 liquid-glass rounded-full px-5 py-2.5 cursor-pointer">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-white text-sm font-medium">Reserve Yours</span>
        </button>

        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden liquid-glass rounded-full w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer relative z-[60]"
        >
          <span className="w-5 h-[1.5px] bg-white rounded-full" />
          <span className="w-3.5 h-[1.5px] bg-white rounded-full" />
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="measured fixed inset-0 z-[55] bg-[#0a0a0a] flex flex-col items-center justify-center">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-5 right-6 liquid-glass rounded-full w-10 h-10 flex items-center justify-center cursor-pointer"
            style={{ animation: 'measured-menu-rotate-in 0.4s cubic-bezier(0.77,0,0.18,1) forwards' }}
          >
            <span className="absolute w-4 h-[1.5px] bg-white rounded-full rotate-45" />
            <span className="absolute w-4 h-[1.5px] bg-white rounded-full -rotate-45" />
          </button>

          <div className="flex flex-col items-center gap-6">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMenuOpen(false)}
                className="text-white/90 text-3xl sm:text-4xl font-medium"
                style={{
                  animation: `measured-fade-up 0.5s cubic-bezier(0.77,0,0.18,1) ${100 + i * 60}ms forwards`,
                  opacity: 0,
                }}
              >
                {link}
              </a>
            ))}
          </div>

          <button
            className="absolute bottom-10 liquid-glass rounded-full px-6 py-3 flex items-center gap-2 cursor-pointer"
            style={{
              animation: 'measured-fade-up 0.5s cubic-bezier(0.77,0,0.18,1) 460ms forwards',
              opacity: 0,
            }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-white text-sm font-medium">Reserve Yours</span>
          </button>
        </div>
      )}

      <style>{`
        @keyframes measured-fade-up {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes measured-menu-rotate-in {
          0% { opacity: 0; transform: rotate(-90deg) scale(0.8); }
          100% { opacity: 1; transform: rotate(0deg) scale(1); }
        }
      `}</style>
    </>
  )
}
