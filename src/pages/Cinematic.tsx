import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, User, Menu, X, Star, Clock, Calendar, Play, ChevronLeft, ChevronRight } from 'lucide-react'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4'

const NAV_LINKS = ['Movies', 'TV Series', "Editor's Pick", 'Interviews', 'User Reviews']

export default function Cinematic() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 z-0 w-full h-full object-cover"
        src={VIDEO_URL}
      />

      {/* Bottom Blur Overlay */}
      <div
        className="fixed inset-0 z-1 pointer-events-none"
        style={{
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
        }}
      />

      {/* Back to Home */}
      <Link
        to="/"
        className="fixed top-4 left-4 md:left-12 z-[60] flex items-center gap-2 text-white/50 hover:text-white text-xs tracking-wide transition-colors duration-200"
      >
        All Designs
      </Link>

      {/* Navbar */}
      <nav className="relative z-50 px-4 sm:px-6 md:px-12 py-4 md:py-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="h-8 md:h-10 animate-blur-fade-up" style={{ animationDelay: '0ms' }}>
          <span className="text-xl md:text-2xl font-bold tracking-tight">CINEMATIC</span>
        </a>

        {/* Center Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href="#"
              className="text-sm hover:text-gray-300 transition-colors duration-200 animate-blur-fade-up"
              style={{ animationDelay: `${100 + i * 50}ms` }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right (Desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#"
            className="liquid-glass rounded-full flex items-center gap-2 px-4 md:px-6 py-2 text-sm animate-blur-fade-up"
            style={{ animationDelay: '350ms' }}
          >
            <Search size={18} />
            <span>Search</span>
          </a>
          <a
            href="#"
            className="liquid-glass rounded-full w-10 h-10 flex items-center justify-center animate-blur-fade-up"
            style={{ animationDelay: '400ms' }}
          >
            <User size={18} />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden liquid-glass rounded-full w-10 h-10 flex items-center justify-center animate-blur-fade-up"
          style={{ animationDelay: '350ms' }}
          aria-label="Toggle menu"
        >
          <div className="relative w-5 h-5">
            <Menu
              size={20}
              className={`absolute inset-0 transition-all duration-500 ease-out ${menuOpen ? 'opacity-0 scale-50 rotate-180' : 'opacity-100 scale-100 rotate-0'}`}
            />
            <X
              size={20}
              className={`absolute inset-0 transition-all duration-500 ease-out ${menuOpen ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-180'}`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-[72px] left-0 right-0 z-40 transition-all duration-500 ease-out ${
          menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-gray-900/95 backdrop-blur-lg border-t border-b border-gray-800 shadow-2xl">
          <div className="px-4 py-4 flex flex-col">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link}
                href="#"
                className={`py-3 px-3 rounded-lg hover:bg-gray-800/50 transition-all duration-300 ${
                  menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                }`}
                style={{ transitionDelay: menuOpen ? `${i * 50}ms` : '0ms' }}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="sm:hidden px-4 pb-4 flex gap-3 border-t border-gray-800 pt-4">
            <a href="#" className="liquid-glass rounded-full flex items-center gap-2 px-4 py-2 text-sm flex-1 justify-center">
              <Search size={18} />
              <span>Search</span>
            </a>
            <a href="#" className="liquid-glass rounded-full w-10 h-10 flex items-center justify-center">
              <User size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 pb-8 md:pb-16 h-full">
        <div className="flex flex-col md:flex-row items-end gap-8">
          {/* Left side */}
          <div className="flex-1">
            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm animate-blur-fade-up" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center gap-1.5">
                <Star size={16} className="fill-white sm:w-5 sm:h-5" />
                <span className="font-medium">8.7/10 IMDB</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={16} />
                <span>132 min</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={16} />
                <span>April, 2025</span>
              </div>
            </div>

            {/* Title */}
            <h1
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal mb-4 md:mb-6 animate-blur-fade-up"
              style={{ letterSpacing: '-0.04em', animationDelay: '400ms' }}
            >
              Step Through. Work Smarter.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 md:mb-12 max-w-2xl animate-blur-fade-up" style={{ animationDelay: '500ms' }}>
              A voyage through forgotten realms, where past and future intertwine.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="#"
                className="bg-white text-black rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 flex items-center gap-2 hover:bg-gray-200 transition-colors duration-200 animate-blur-fade-up"
                style={{ animationDelay: '600ms' }}
              >
                <Play size={18} className="fill-black" />
                <span>Watch Now</span>
              </a>
              <a
                href="#"
                className="liquid-glass rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 animate-blur-fade-up"
                style={{ animationDelay: '700ms' }}
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right side — Navigation arrows */}
          <div className="flex gap-3 md:w-auto">
            <button
              className="liquid-glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center animate-blur-fade-up"
              style={{ animationDelay: '800ms' }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="liquid-glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center animate-blur-fade-up"
              style={{ animationDelay: '900ms' }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
