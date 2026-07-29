import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionTemplate } from 'motion/react'
import SynapseXLogo from './SynapseXLogo'
import ScrambleIn from './ScrambleIn'
import ScrambleText from './ScrambleText'
import SquashHamburger from './SquashHamburger'

const VIDEOS = {
  hero: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_083515_290e5a10-0b95-41af-a5e2-32b6389baa4d.mp4',
  cinematic: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_092455_089c54f8-3b03-4966-9df1-e9746063d0ef.mp4',
  metrics: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4',
  tech: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095750_32a52ce0-2005-45c9-9093-41f03fde9530.mp4',
  footer: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_080203_fd7f4f85-3a86-4837-8192-85e7bfe68e75.mp4',
}

const METRICS = [
  { value: '2.4ms', label: 'Synaptic Latency' },
  { value: '99.7%', label: 'Signal Accuracy' },
  { value: '140B', label: 'Neural Parameters' },
]

const TECH_ITEMS = [
  { title: 'Cortical Mapping', desc: 'Real-time spatial reconstruction of active neural regions.' },
  { title: 'Signal Isolation', desc: 'Separates cognitive intent from biological noise.' },
  { title: 'State Prediction', desc: 'Anticipates cognitive transitions before they occur.' },
  { title: 'Loop Feedback', desc: 'Closed-loop adjustment based on outcome correlation.' },
]

const LAYERS = [
  { num: 'Layer 1', label: 'Capture' },
  { num: 'Layer 2', label: 'Process' },
  { num: 'Layer 3', label: 'Interface' },
]

const EASE_SPRING = [0.215, 0.610, 0.355, 1.000] as [number, number, number, number]

export default function SynapseX() {
  const [entranceComplete, setEntranceComplete] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [navHover, setNavHover] = useState<string | null>(null)
  const [dlHover, setDlHover] = useState(false)
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const seekOffsetRef = useRef(0)
  const seekingRef = useRef(false)

  useEffect(() => {
    const timer = setTimeout(() => setEntranceComplete(true), 800)
    return () => clearTimeout(timer)
  }, [])

  /* Hero mouse-scrub */
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const vid = heroVideoRef.current
    if (!vid || !vid.duration || seekingRef.current) return
    const dx = e.movementX * 0.8
    seekOffsetRef.current = Math.max(0, Math.min(vid.duration, seekOffsetRef.current + dx * (vid.duration / window.innerWidth)))
    vid.currentTime = seekOffsetRef.current
  }, [])

  const handleSeeked = useCallback(() => {
    seekingRef.current = false
  }, [])

  /* Second section scroll-driven 3D text */
  const cinematicRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cinematicRef,
    offset: ['start end', 'end start'],
  })
  const springProgress = useSpring(scrollYProgress, { stiffness: 15, damping: 32, mass: 1.8 })
  const yScale = useTransform(springProgress, [0, 1], [60, -120])
  const yScaleValue = useMotionTemplate`${yScale}px`
  const opacity2 = useTransform(springProgress, [0.3, 0.5], [0, 1])

  return (
    <div
      className="synapse-x bg-black text-white scrollbar-hide"
      style={{ fontFamily: '"Space Mono", monospace' }}
      onMouseMove={handleMouseMove}
    >
      {/* ===== NAVBAR ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-4 sm:px-6 md:px-8"
        style={{ opacity: entranceComplete ? 1 : 0, transition: 'opacity 0.8s' }}
      >
        {/* Left: Logo pill + expanding menu */}
        <div className="flex items-center gap-2">
          {/* Logo pill */}
          <motion.div
            className="hidden sm:flex"
            animate={menuOpen ? { width: 0, opacity: 0, overflow: 'hidden' } : { width: 'auto', opacity: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <motion.a
              href="#"
              className="flex items-center gap-2 h-12 px-5 rounded-[14px] cursor-pointer"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.22)' }}
              whileTap={{ scale: 0.98 }}
            >
              <SynapseXLogo size={18} color="#fff" />
              <span className="text-base font-medium tracking-tight text-white">SynapseX</span>
            </motion.a>
          </motion.div>

          {/* Mobile logo pill (hidden when menu open) */}
          <motion.div
            className="sm:hidden"
            animate={menuOpen ? { width: 0, opacity: 0, overflow: 'hidden' } : { width: 'auto', opacity: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <motion.a
              href="#"
              className="flex items-center gap-1.5 h-9 px-3 rounded-[10px] cursor-pointer"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.22)' }}
              whileTap={{ scale: 0.98 }}
            >
              <SynapseXLogo size={14} color="#fff" />
              <span className="text-[13px] font-medium tracking-tight text-white">SynapseX</span>
            </motion.a>
          </motion.div>

          {/* Expanding menu pill */}
          <motion.div
            className="flex items-center gap-1"
            style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', borderRadius: 14, height: 48 }}
            animate={{ width: menuOpen ? 290 : 48 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <motion.button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: menuOpen ? 'rgba(255,255,255,0.1)' : 'transparent', borderRadius: menuOpen ? 11 : 14, width: menuOpen ? 36 : 48, height: menuOpen ? 36 : 48, marginLeft: menuOpen ? 6 : 0 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
            >
              <SquashHamburger isOpen={menuOpen} isMobile={false} />
            </motion.button>

            {/* Nav links */}
            {menuOpen && (
              <motion.div
                className="flex items-center gap-4 ml-2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {['About', 'Metrics'].map((label) => (
                  <a
                    key={label}
                    href={label === 'About' ? '#about' : '#metrics'}
                    className="text-white/85 hover:text-white text-base font-normal no-underline"
                    onMouseEnter={() => setNavHover(label)}
                    onMouseLeave={() => setNavHover(null)}
                    onClick={() => setMenuOpen(false)}
                  >
                    <ScrambleText text={label} isHovered={navHover === label} />
                  </a>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Right: Download button */}
        <motion.a
          href="#download"
          className="hidden sm:flex items-center gap-2 h-12 px-6 bg-white rounded-full text-black text-sm font-medium no-underline cursor-pointer"
          whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setDlHover(true)}
          onMouseLeave={() => setDlHover(false)}
        >
          <i className="bi bi-apple text-base" />
          <ScrambleText text="Download" isHovered={dlHover} />
        </motion.a>

        {/* Mobile download */}
        <motion.a
          href="#download"
          className="sm:hidden flex items-center gap-1.5 h-9 px-3.5 bg-white rounded-full text-black text-[13px] font-medium no-underline cursor-pointer"
          whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
          whileTap={{ scale: 0.97 }}
        >
          <i className="bi bi-apple text-xs" />
          Download
        </motion.a>
      </nav>

      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative h-screen h-[100dvh] w-full overflow-hidden">
        <video
          ref={heroVideoRef}
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={VIDEOS.hero}
          onSeeked={handleSeeked}
          style={{ cursor: 'crosshair' }}
        />
        <div className="absolute inset-0 dot-grid pointer-events-none" />

        {/* Watermark */}
        <div
          className="watermark-text absolute pointer-events-none select-none"
          style={{
            fontFamily: "'Anton SC', sans-serif",
            fontSize: 'clamp(120px, 30vw, 521px)',
            letterSpacing: -4,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, calc(-50% + 50px))',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          TRANSCENDENCE
        </div>

        {/* Content */}
        <div
          className="relative z-10 h-full flex flex-col px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12"
          style={{ opacity: entranceComplete ? 1 : 0, transition: 'opacity 1s' }}
        >
          <div className="flex-1" />
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-4">
              <h1
                className="text-white font-light leading-[0.95] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(40px, 10vw, 100px)' }}
              >
                <ScrambleIn text="Brain" delay={200} triggered={entranceComplete} />
                <br />
                <ScrambleIn text="And Body" delay={500} triggered={entranceComplete} />
              </h1>
              <motion.p
                className="max-w-sm text-[13px] sm:text-[15px] text-white/60 leading-relaxed"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE_SPRING, delay: 0.2 }}
              >
                Built at the intersection of neuroscience and artificial intelligence. SynapseX continuously maps neural pathways, cognitive load, and physiological states into a single adaptive intelligence layer.
              </motion.p>
            </div>
            <h1
              className="text-white font-light leading-[0.95] tracking-[-0.03em] text-left md:text-right"
              style={{ fontSize: 'clamp(40px, 10vw, 100px)' }}
            >
              <ScrambleIn text="One" delay={700} triggered={entranceComplete} />
              <br />
              <ScrambleIn text="Network" delay={1000} triggered={entranceComplete} />
            </h1>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: CINEMATIC TEXT ===== */}
      <section ref={cinematicRef} className="relative h-screen h-[100dvh] w-full overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src={VIDEOS.cinematic} />
        <div
          className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
          style={{ height: 180, background: 'linear-gradient(to bottom, #010103, transparent)' }}
        />
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.p
            className="font-sans font-normal text-center text-white select-none px-6 sm:px-12"
            style={{
              fontSize: 'clamp(22px, 4vw, 42px)',
              lineHeight: 1.35,
              letterSpacing: '-0.02em',
              maxWidth: 1280,
              perspective: 400,
              rotateX: 24,
              translateY: yScaleValue,
              translateZ: 15,
              opacity: opacity2,
            }}
          >
            A neural-AI interface built on the architecture of the human nervous system. SynapseX translates synaptic activity into computational intelligence. Every signal becomes measurable, structured, and visible. It continuously reconstructs internal state as a dynamic neural map. Biological noise is filtered into actionable cognitive patterns.
          </motion.p>
        </div>
      </section>

      {/* ===== SECTION 3: METRICS ===== */}
      <section id="metrics" className="relative min-h-screen w-full overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src={VIDEOS.metrics} />
        <div className="relative z-10 flex items-center justify-center min-h-screen px-6 py-32">
          <div className="max-w-6xl w-full">
            <motion.p
              className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-20 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              Performance Metrics
            </motion.p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
              {METRICS.map((m, i) => (
                <motion.div
                  key={m.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="text-white font-light tracking-[-0.04em] leading-none"
                    style={{ fontSize: 'clamp(48px, 10vw, 96px)' }}
                  >
                    {m.value}
                  </div>
                  <div className="text-white/40 text-[13px] sm:text-[15px] mt-4 tracking-wide">
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: TECHNOLOGY ===== */}
      <section id="about" className="relative h-screen h-[100dvh] w-full overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src={VIDEOS.tech} />
        <div className="relative z-10 h-full flex flex-col px-8 sm:px-12 md:px-16 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <motion.h2
              className="text-white font-light leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(36px, 8vw, 72px)' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              Adaptive
              <br />
              Intelligence
            </motion.h2>
            <motion.p
              className="text-white/50 text-[13px] sm:text-[15px] leading-relaxed max-w-xs md:text-right md:pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2 }}
              viewport={{ once: true }}
            >
              The system learns your neural baseline within 72 hours. From there, every cognitive state is mapped, predicted, and optimized in real time.
            </motion.p>
          </div>

          <div className="flex-1" />

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {TECH_ITEMS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-white text-[14px] sm:text-[16px] font-normal mb-2">{item.title}</div>
                <div className="text-white/40 text-[12px] sm:text-[14px] leading-relaxed">{item.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== SECTION 5: ARCHITECTURE ===== */}
      <section className="min-h-screen w-full bg-black flex items-center justify-center px-6 py-32">
        <motion.div
          className="max-w-3xl w-full text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-8">
            Architecture
          </p>
          <h2
            className="text-white font-light leading-[1.15] tracking-[-0.02em] mb-10"
            style={{ fontSize: 'clamp(28px, 6vw, 56px)' }}
          >
            Three layers. Zero friction.
          </h2>
          <p className="text-white/45 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto">
            Sensor layer captures raw bioelectric signals. Processing layer isolates intent. Interface layer delivers structured output to any connected system.
          </p>
        </motion.div>
      </section>

      {/* Layer Cards */}
      <section className="bg-black pb-32 px-6">
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {LAYERS.map((layer, i) => (
            <motion.div
              key={layer.num}
              className="w-full max-w-md h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="text-white/30 text-[12px] tracking-[0.15em] uppercase">{layer.num}</span>
              <span className="text-white text-[16px] sm:text-[18px] font-light">{layer.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-black overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[400px]">
          <div className="md:w-1/2 h-[300px] md:h-auto overflow-hidden">
            <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={VIDEOS.footer} />
          </div>
          <div className="md:w-1/2 flex flex-col justify-between p-10 sm:p-16">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <SynapseXLogo size={18} color="rgba(255,255,255,0.7)" />
                <span className="text-[15px] font-medium tracking-tight text-white/70">SynapseX</span>
              </div>
              <p className="text-white/40 text-[14px] sm:text-[15px] leading-relaxed max-w-sm">
                The next evolution of human-machine interaction. Built for those who refuse to be limited by biology alone.
              </p>
            </div>
            <p className="text-white/25 text-[12px] mt-12">
              (c) 2026 SynapseX Labs. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
