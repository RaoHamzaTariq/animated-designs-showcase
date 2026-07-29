import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  {
    label: 'Product',
    items: ['Connections', 'Workflows', 'Insights'],
  },
  {
    label: 'Solutions',
    items: ['Guides', 'Use cases', 'API reference'],
  },
  {
    label: 'About',
    items: ['Our story', 'Open roles', 'Reach us'],
  },
  {
    label: 'Plans',
    items: null,
  },
]

export default function Flowpath() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null)

  return (
    <section className="flowpath relative h-screen w-full overflow-hidden bg-black">
      {/* Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260703_053131_1ec3dd1c-d627-44fb-ab20-6e1fce41b0d5.mp4"
      />
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Nav */}
        <nav className="w-full px-5 sm:px-6 md:px-12 lg:px-16 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 2L22 8V14L14 8L6 14V8L14 2Z" fill="white" fillOpacity="0.9" />
                <path d="M14 10L22 16V22L14 16L6 22V16L14 10Z" fill="white" fillOpacity="0.5" />
              </svg>
              <span className="text-white text-lg sm:text-xl font-medium tracking-tight">flowpath</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.items && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="flex items-center gap-1 text-white/90 hover:text-white text-sm font-medium transition-colors cursor-pointer">
                    {item.label}
                    {item.items && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`}
                      />
                    )}
                  </button>
                  {item.items && openDropdown === item.label && (
                    <div
                      className="animate-dropdown !absolute top-full left-0 liquid-glass rounded-xl py-3 px-2 min-w-[160px] shadow-xl"
                      style={{ zIndex: 50 }}
                    >
                      {item.items.map((sub) => (
                        <a
                          key={sub}
                          href={`#${sub.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block text-white/80 hover:text-white text-sm rounded-lg hover:bg-white/5 px-3 py-2 transition-colors no-underline"
                        >
                          {sub}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#login"
                className="text-white/90 hover:text-white text-sm font-medium transition-colors no-underline"
              >
                Log in
              </a>
              <button className="liquid-glass rounded-full px-5 py-2 text-white text-sm font-medium cursor-pointer">
                Try it free
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white cursor-pointer relative w-6 h-6 flex items-center justify-center"
            >
              <span
                className="absolute transition-all duration-300"
                style={{
                  opacity: mobileOpen ? 0 : 1,
                  transform: mobileOpen ? 'rotate(90deg) scale(0.75)' : 'rotate(0) scale(1)',
                }}
              >
                <Menu size={22} />
              </span>
              <span
                className="absolute transition-all duration-300"
                style={{
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? 'rotate(0) scale(1)' : 'rotate(-90deg) scale(0.75)',
                }}
              >
                <X size={22} />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="mx-5 sm:mx-6 bg-[#2C221C]/95 backdrop-blur-xl rounded-2xl p-6">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => item.items && setMobileDropdown(mobileDropdown === item.label ? null : item.label)}
                  className="flex items-center justify-between w-full text-white/90 text-sm font-medium py-2.5 cursor-pointer"
                >
                  {item.label}
                  {item.items && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${mobileDropdown === item.label ? 'rotate-180' : ''}`}
                    />
                  )}
                </button>
                {item.items && mobileDropdown === item.label && (
                  <div className="pl-4 pb-2">
                    {item.items.map((sub) => (
                      <a
                        key={sub}
                        href={`#${sub.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block text-white/70 text-sm py-1.5 no-underline"
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
              <a href="#login" className="text-white/90 text-sm font-medium no-underline">Log in</a>
              <button className="liquid-glass rounded-full px-5 py-2.5 text-white text-sm font-medium w-fit cursor-pointer">
                Try it free
              </button>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="flex-1 flex items-start justify-center pt-16 sm:pt-20 md:pt-24">
          <div className="text-center max-w-3xl px-4">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-[-0.02em]">
              Bridge the
              <br />
              gaps. <span className="text-white/60">Ditch the</span>
              <br />
              <span className="text-white/60">grindwork.</span>
            </h1>
            <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-md mx-auto mt-6 sm:mt-8">
              Flowpath unifies your complete wellness tools, so your crew spends less energy plugging gaps and more on real progress.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <button className="px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-gray-900 text-sm font-semibold rounded-full hover:bg-white/90 transition-colors cursor-pointer">
                Begin your journey
              </button>
              <button className="px-5 sm:px-6 py-2.5 sm:py-3 liquid-glass rounded-full text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer">
                See it live
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
