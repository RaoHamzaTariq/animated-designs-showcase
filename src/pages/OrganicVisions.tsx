import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = ['Wander', 'Archive', 'Story', 'Connect']

const HEADING_LINE1 = 'WITNESS THE'
const HEADING_LINE2 = 'HIDDEN REALM'

function StaggeredFade({ text }: { text: string }) {
  return (
    <span className="inline-flex flex-wrap">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.001, delay: i * 0.07 }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  )
}

export default function OrganicVisions() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ backgroundColor: '#010101', fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Video */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover object-center" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Nav */}
        <nav className="relative z-20 flex items-center justify-between px-5 sm:px-8 py-6 md:py-8">
          <span
            className="text-white uppercase font-light tracking-[0.25em] md:tracking-[0.3em] text-sm md:text-base select-none"
            style={{ fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif" }}
          >
            Organic Visions
          </span>

          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white/80 hover:text-white uppercase text-xs lg:text-sm tracking-[0.2em] transition-all duration-300 no-underline"
                style={{ fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif", fontWeight: 300 }}
              >
                {item}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white cursor-pointer bg-transparent border-none p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed top-16 left-4 right-4 z-50 md:hidden mobile-menu-glass rounded-2xl py-8 flex flex-col items-center gap-5"
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 + i * 0.06 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/90 hover:text-white uppercase tracking-[0.25em] font-light no-underline text-sm"
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-12 sm:pt-16 md:pt-24">
          <h1
            className="text-white font-normal leading-[1.08] tracking-tight mb-6 sm:mb-8"
            style={{
              fontFamily: "'Garamond', 'Times New Roman', serif",
              fontSize: 'clamp(2.25rem, 6vw, 5rem)',
            }}
          >
            <span className="sm:hidden">
              <StaggeredFade text={HEADING_LINE1} />
              <br />
              <StaggeredFade text={HEADING_LINE2} />
            </span>
            <span className="hidden sm:inline">
              <StaggeredFade text={`${HEADING_LINE1} ${HEADING_LINE2}`} />
            </span>
          </h1>

          <motion.p
            className="text-white/70 font-light leading-relaxed max-w-xs sm:max-w-md mb-8 sm:mb-10"
            style={{ fontSize: 'clamp(0.875rem, 2vw, 1.125rem)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            An odyssey through delicate living forms,
            <br className="hidden sm:block" />
            revealed by lens and curiosity.
          </motion.p>

          <motion.button
            className="liquid-glass rounded-full text-white/90 uppercase tracking-[0.18em] sm:tracking-[0.2em] border-none cursor-pointer"
            style={{
              padding: 'clamp(0.875rem, 2vw, 1rem) clamp(1.75rem, 4vw, 2.5rem)',
              fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.0 }}
          >
            Begin the Experience
          </motion.button>
        </div>
      </div>
    </div>
  )
}
