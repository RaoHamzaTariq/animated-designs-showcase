import { useState } from 'react'
import { ShoppingCart, Menu, X, BarChart3, Heart } from 'lucide-react'
import BoomerangVideoBg from './BoomerangVideoBg'

const NAV_ITEMS = ['Anthology', 'Talents', 'Sound diary', 'Playback salon']

const SVG_LOGO = 'M 256 256 L 128 256 C 198.692 256 256 198.692 256 128 C 256 57.308 198.692 0 128 0 C 57.308 0 0 57.308 0 128 C 0 198.692 57.308 256 128 256 L 0 256 L 0 0 L 256 0 Z M 128 104 C 141.255 104 152 114.745 152 128 C 152 141.255 141.255 152 128 152 C 114.745 152 104 141.255 104 128 C 104 114.745 114.745 104 128 104 Z'

export default function Quietpress() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [liked, setLiked] = useState(false)

  return (
    <div className="relative h-screen w-full overflow-hidden" style={{ fontFamily: "'Helvetica Regular', Helvetica, Arial, sans-serif" }}>
      <BoomerangVideoBg src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260611_183632_c311af08-e4b7-458f-81e7-79847a49b3d3.mp4" />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 px-4 sm:px-6 py-4 sm:py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-white" viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d={SVG_LOGO} />
            </svg>
            <span className="text-base tracking-tight text-white">quietpress</span>
          </div>

          {/* Nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm text-white/90 hover:text-white no-underline transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button className="rounded-xl bg-white p-1 pr-3 sm:pr-4 flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer border-none">
              <span className="h-7 w-7 rounded-lg bg-blue-700 flex items-center justify-center">
                <ShoppingCart size={14} strokeWidth={2} className="text-white" />
              </span>
              <span className="text-sm text-blue-700 font-medium">
                <span className="hidden sm:inline">Cart </span>(0)
              </span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden liquid-glass h-9 w-9 rounded-xl flex items-center justify-center cursor-pointer"
              style={{ background: 'rgba(255, 255, 255, 0.16)' }}
            >
              {menuOpen ? <X size={18} className="text-white" /> : <Menu size={18} className="text-white" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="absolute top-16 left-4 right-4 z-30 liquid-glass rounded-2xl p-2 md:hidden" style={{ background: 'rgba(255, 255, 255, 0.16)' }}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="block rounded-xl px-4 py-3 text-sm text-white/90 hover:bg-white/10 no-underline transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center pt-28 sm:pt-36 md:pt-44 px-4 sm:px-6">
        {/* Tag badge */}
        <div className="animate-fade-up delay-1 liquid-glass rounded-lg px-4 py-1.5 text-xs sm:text-sm text-white mb-5 sm:mb-6">
          Press 04 . Vernal woods
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up delay-2 max-w-3xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-white">
          records cut for the
          <br />
          calm listener.
        </h1>

        {/* Subtext */}
        <p className="animate-fade-up delay-3 mt-5 sm:mt-6 max-w-md text-sm sm:text-base md:text-lg leading-relaxed text-white/90">
          Drone, roots, and nature-captured sound on wax LPs. Every disc cut just once, snag it or miss.
        </p>

        {/* Buttons */}
        <div className="animate-fade-up delay-4 mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <button className="rounded-xl bg-white px-7 py-2.5 text-sm text-gray-900 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer border-none font-medium">
            Browse the shelves
          </button>
          <button className="liquid-glass rounded-xl px-7 py-2.5 text-sm text-white hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer">
            Newest arrivals
          </button>
        </div>
      </div>

      {/* Now Playing Widget */}
      <div className="animate-fade-up delay-5 absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-10 w-[270px] sm:w-72">
        <div className="rounded-2xl bg-white p-2.5 pr-4 shadow-lg">
          <div className="flex items-start gap-3">
            <span className="h-11 w-11 rounded-xl bg-blue-700 flex items-center justify-center shrink-0">
              <BarChart3 size={20} strokeWidth={2.5} className="text-white" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 truncate">Helia Marsh -- Fern Light</p>
              <div className="h-1 rounded-full bg-gray-200 mt-1.5">
                <div className="h-full rounded-full bg-blue-700 w-[30%]" />
              </div>
              <div className="flex justify-between mt-0.5">
                <span className="text-[10px] text-gray-500">0:33</span>
                <span className="text-[10px] text-gray-500">-1:21</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <button className="flex-1 rounded-2xl bg-white py-2 text-sm text-gray-900 shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer border-none font-medium">
            Prev
          </button>
          <button
            onClick={() => setLiked(!liked)}
            className="h-10 w-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer border-none"
          >
            <Heart size={16} className={liked ? 'fill-blue-700 text-blue-700' : 'text-blue-700'} />
          </button>
          <button className="flex-1 rounded-2xl bg-white py-2 text-sm text-gray-900 shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer border-none font-medium">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
