import { useState, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'

const VIDEOS = [
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
    label: 'Golden Hour',
  },
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
    label: 'Still Water',
  },
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
    label: 'Deep Woods',
  },
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
    label: 'Quiet Dawn',
  },
]

const NAV_LINKS = ['How It Works', 'Features', 'Pricing', 'Community']

export default function Lumora() {
  const [activeVideo, setActiveVideo] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cooldownRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const handleVideoSwitch = useCallback(
    (index: number) => {
      if (index === activeVideo || isTransitioning) return
      setIsTransitioning(true)
      setActiveVideo(index)
      if (cooldownRef.current) clearTimeout(cooldownRef.current)
      cooldownRef.current = setTimeout(() => setIsTransitioning(false), 1000)
    },
    [activeVideo, isTransitioning],
  )

  const isDarkMode = activeVideo === 2
  const fg = isDarkMode ? '#182C41' : '#ffffff'
  const fg80 = isDarkMode ? '#182C41CC' : '#ffffffCC'

  return (
    <section className="lumora relative w-full h-screen overflow-hidden bg-black">
      {VIDEOS.map((video, i) => (
        <video
          key={i}
          autoPlay
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${i === activeVideo ? 'opacity-100' : 'opacity-0'}`}
          src={video.url}
        />
      ))}

      {/* PNG Overlay */}
      <div
        className="absolute inset-0 z-1 animate-train-bob"
        style={{
          backgroundImage:
            'url(https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="relative z-2 flex flex-col h-full">
        {/* Nav */}
        <nav className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <span
            className="text-white text-xl sm:text-2xl italic select-none"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Lumora
          </span>

          <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-3 py-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                className="font-ui px-3 py-1.5 text-sm text-white/90 hover:text-white transition-colors rounded-full hover:bg-white/5 no-underline"
              >
                {link}
              </a>
            ))}
            <button className="font-ui ml-2 bg-white text-black text-sm font-medium rounded-full px-4 py-1.5 hover:opacity-90 transition-opacity cursor-pointer">
              Get Started
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden liquid-glass rounded-full p-2 cursor-pointer flex items-center justify-center"
            style={{ width: 40, height: 40 }}
          >
            <motion.span
              className="flex items-center justify-center w-full h-full"
              animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <motion.span
                className="absolute flex items-center justify-center"
                animate={{
                  rotate: mobileMenuOpen ? -90 : 0,
                  scale: mobileMenuOpen ? 0.75 : 1,
                  opacity: mobileMenuOpen ? 0 : 1,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <Menu size={20} className="text-white" />
              </motion.span>
              <motion.span
                className="absolute flex items-center justify-center"
                animate={{
                  rotate: mobileMenuOpen ? 0 : 90,
                  scale: mobileMenuOpen ? 1 : 0.75,
                  opacity: mobileMenuOpen ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <X size={20} className="text-white" />
              </motion.span>
            </motion.span>
          </button>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <div className="flex flex-col items-center gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link}
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + i * 0.05,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white text-3xl hover:opacity-80 transition-opacity no-underline"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {link}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + NAV_LINKS.length * 0.05,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-ui mt-4 bg-white text-black text-base font-medium rounded-full px-6 py-3 hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1" />

        <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6 sm:pb-10 flex flex-col items-center text-center">
          <div
            className="liquid-glass rounded-full px-4 py-1.5 sm:px-5 sm:py-2 mb-5 sm:mb-7"
            style={{ transition: 'color 700ms' }}
          >
            <span
              className="font-ui text-xs sm:text-sm"
              style={{ color: fg80, transition: 'color 700ms' }}
            >
              Over 10,000 minds already finding their clarity
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] max-w-4xl mx-auto"
            style={{ color: fg, transition: 'color 700ms' }}
          >
            Clarity in an Endlessly
            <br />
            Noisy Universe
          </h1>

          <p
            className="font-ui mt-4 sm:mt-5 max-w-xl leading-relaxed text-sm sm:text-base"
            style={{ color: fg80, transition: 'color 700ms' }}
          >
            Rise above the chaos of pings, infinite scrolling, and relentless demands. Discover how to protect
            your presence and create with intention.
          </p>

          <div
            className="liquid-glass rounded-full flex items-center justify-between p-1 w-full max-w-[320px] sm:max-w-sm mt-6 sm:mt-8"
            style={{ transition: 'color 700ms' }}
          >
            <input
              type="email"
              placeholder="Your Best Email"
              className="font-ui bg-transparent border-none outline-none text-xs sm:text-sm px-3 sm:px-4 py-2 flex-1 min-w-0 placeholder:text-white/40"
              style={{ color: fg, transition: 'color 700ms' }}
            />
            <button className="font-ui bg-white text-black text-xs sm:text-sm font-medium rounded-full px-3 sm:px-5 py-2 whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer">
              Get Early Access
            </button>
          </div>

          <div
            className="font-ui flex items-center gap-4 sm:gap-6 mt-6 sm:mt-8"
            style={{ transition: 'color 700ms' }}
          >
            {VIDEOS.map((video, i) => (
              <button
                key={i}
                onClick={() => handleVideoSwitch(i)}
                className="text-xs sm:text-sm transition-all duration-300 pb-1 cursor-pointer"
                style={{
                  color: activeVideo === i ? fg : fg80,
                  borderBottom: activeVideo === i ? `1px solid ${fg}` : '1px solid transparent',
                  transition: 'color 300ms, border-color 300ms',
                }}
              >
                {video.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1" />

        <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
          <div className="font-ui flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-0" style={{ color: fg80 }}>
            <span className="px-0 sm:px-3">60+ Deep Sessions</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="px-0 sm:px-3">12,000+ Creators</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="px-0 sm:px-3">4.8 User Satisfaction</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="px-0 sm:px-3">Intentional-First Design</span>
          </div>
        </div>
      </div>
    </section>
  )
}
