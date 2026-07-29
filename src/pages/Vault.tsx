import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRightCircle, Zap, LockKeyhole, Fingerprint, Menu, X } from 'lucide-react'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_131516_eca35265-ea66-4fbd-8d52-22aae6e1a503.mp4'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 256 256" fill="#192837">
      <path d="M 64 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 L 128 64 L 128 64.5 L 161 32 L 192 0 L 256 0 L 256 64 L 192 128 L 128 128 L 128 192 L 96 223 L 63.5 256 L 0 256 L 0 192 Z" />
      <path d="M 256 192 L 224 223 L 191.5 256 L 128 256 L 128 192 L 192 128 L 256 128 Z" />
    </svg>
  )
}

const NAV_LINKS = ['Vault', 'Plans', 'Install', 'News', 'Help']

const SHEET_LINKS = ['Vault', 'Plans', 'Install', 'News', 'Help']

export default function Vault() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="vault relative min-h-screen w-full overflow-hidden" style={{ fontFamily: "var(--font-body)", color: 'var(--color-text)' }}>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
        src={VIDEO_URL}
      />

      {/* Back to Home */}
      <Link
        to="/"
        className="fixed top-5 left-5 md:left-8 z-[60] flex items-center gap-2 text-[#192837]/50 hover:text-[#192837] text-xs tracking-wide transition-opacity duration-200"
      >
        All Designs
      </Link>

      {/* Navbar */}
      <nav className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <Logo />
        </a>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a key={link} href="#" className="text-sm font-medium hover:opacity-70 transition-opacity duration-200" style={{ color: 'var(--color-text)' }}>
              {link}
            </a>
          ))}
        </div>

        {/* Right CTAs (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm font-semibold px-5 py-2.5 rounded-full text-white hover:shadow-lg active:scale-95 transition-all duration-200"
            style={{ background: 'var(--color-accent)' }}
          >
            Start For Free
          </a>
          <a
            href="#"
            className="text-sm font-semibold px-5 py-2.5 rounded-full hover:shadow-md active:scale-95 transition-all duration-200"
            style={{ background: 'var(--color-login-bg)', color: 'var(--color-text)' }}
          >
            Sign In
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden flex items-center justify-center w-10 h-10"
          aria-label="Open menu"
        >
          <Menu size={24} style={{ color: 'var(--color-text)' }} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[70]"
              style={{ background: 'rgba(25,40,55,0.35)', backdropFilter: 'blur(4px)' }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={(def) => {
                if (def && typeof def === 'object' && 'x' in def && def.x === '100%') {
                  // exit complete
                }
              }}
              className="fixed right-0 top-0 z-[80] flex flex-col"
              style={{ width: 'min(88vw, 360px)', height: '100dvh', background: '#CFC8C5', boxShadow: '-12px 0 48px rgba(25,40,55,0.18)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(25,40,55,0.1)' }}
                  aria-label="Close menu"
                >
                  <X size={20} style={{ color: 'var(--color-text)' }} />
                </motion.button>
              </div>

              {/* Divider */}
              <div className="mx-6 h-px" style={{ background: 'rgba(25,40,55,0.12)' }} />

              {/* Nav Links */}
              <div className="flex-1 flex flex-col px-6 py-4 gap-1">
                {SHEET_LINKS.map((link, i) => (
                  <motion.a
                    key={link}
                    href="#"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.18 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[1.1rem] font-medium py-3 px-4 rounded-xl hover:bg-black/10 transition-colors duration-200"
                    style={{ color: 'var(--color-text)' }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="px-6 pb-8 flex flex-col gap-3">
                <motion.a
                  href="#"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + SHEET_LINKS.length * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full text-center py-3.5 rounded-full font-semibold text-white text-[0.95rem]"
                  style={{ background: 'var(--color-accent)' }}
                >
                  Start For Free
                </motion.a>
                <motion.a
                  href="#"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + (SHEET_LINKS.length + 1) * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full text-center py-3.5 rounded-full font-semibold text-[0.95rem]"
                  style={{ background: 'var(--color-login-bg)', color: 'var(--color-text)' }}
                >
                  Sign In
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto" style={{ paddingTop: 'clamp(40px, 8vw, 72px)', paddingBottom: 48 }}>
        <div className="max-w-[660px] mx-auto px-5 text-center">
          {/* Heading */}
          <motion.h1
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.65rem, 5vw, 3rem)', lineHeight: 1.05, letterSpacing: '-0.01em', color: 'var(--color-text)' }}
          >
            Lock <Zap size={24} className="inline align-middle relative" style={{ top: -2, margin: '0 4px', color: 'var(--color-text)' }} /> Down Your <LockKeyhole size={24} className="inline align-middle relative" style={{ top: -2, margin: '0 4px', color: 'var(--color-text)' }} /> Passwords<br />
            with Ironclad Security <Fingerprint size={24} className="inline align-middle relative" style={{ top: -2, marginLeft: 6, color: 'var(--color-text)' }} />
          </motion.h1>

          {/* Subtext */}
          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto mt-5 sm:mt-6"
            style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: 'var(--color-text)', opacity: 0.8, maxWidth: 560, lineHeight: 1.65, textAlign: 'center' }}
          >
            Zero stress, total control. Unbreakable storage, one-tap access, and pro-grade tools for your non-stop world.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-7 sm:mt-8 flex justify-center"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-between gap-8 rounded-[50px] text-white font-semibold min-w-[210px] px-6 py-[17px] shadow-[0_4px_24px_rgba(115,66,226,0.28)] hover:shadow-[0_6px_32px_rgba(115,66,226,0.35)] transition-shadow duration-300"
              style={{ background: 'var(--color-accent)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
            >
              <span>Get It Free</span>
              <ArrowRightCircle size={20} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
