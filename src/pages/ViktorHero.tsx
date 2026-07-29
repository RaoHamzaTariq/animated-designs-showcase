import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'

const VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_030107_874273ea-684a-4e90-bb96-8fdfde48d53d.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_032424_3c9c2a9d-807b-4482-80e6-dd6d9dfd4545.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260627_094019_4214ea73-b963-46a4-8327-61489192de99.mp4',
]

const ROLES = ['WATER WAVE', 'GRIDWAVE', 'LIGHT TUNNEL']

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()))
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])
  return time
}

function useBlobUrls(urls: string[]) {
  const [blobUrls, setBlobUrls] = useState<string[]>([])

  useEffect(() => {
    let cancelled = false
    Promise.all(
      urls.map(async (url) => {
        try {
          const res = await fetch(url)
          const blob = await res.blob()
          return URL.createObjectURL(blob)
        } catch {
          return url
        }
      }),
    ).then((results) => {
      if (!cancelled) setBlobUrls(results)
    })
    return () => { cancelled = true }
  }, [urls])

  return blobUrls.length === urls.length ? blobUrls : urls
}

function useReveal(ref: React.RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(true); observer.disconnect() } },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return revealed
}

export default function ViktorHero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const clock = useClock()
  const videoSources = useBlobUrls(VIDEOS)
  const heroRef = useRef<HTMLDivElement>(null)
  const revealed = useReveal(heroRef)

  const isPink = activeIndex === 0
  const accentColor = isPink ? '#F598F2' : '#ffffff'

  return (
    <div className="viktor-hero relative w-full h-screen overflow-hidden">
      {/* Videos */}
      {videoSources.map((src, i) => (
        <video
          key={i}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${i === activeIndex ? 'opacity-100' : 'opacity-0'}`}
          src={src}
        />
      ))}
      <div className="absolute inset-0 bg-black/10 z-[1]" />

      {/* Header / Nav */}
      <header className="absolute top-0 left-0 right-0 z-10">
        <nav
          className="mx-auto py-9 px-[15px]"
          style={{ maxWidth: 1340 }}
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between">
            {/* Desktop nav links */}
            <div className="hidden max-[809.98px]:hidden flex items-center gap-8 min-[810px]:gap-4 min-[1200px]:gap-8">
              {[
                { num: '01', label: 'Works' },
                { num: '02', label: 'Services' },
                { num: '03', label: 'About' },
                { num: '04', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.num}
                  href={`#${item.label.toLowerCase()}`}
                  className="nav-link-underline no-underline text-white"
                >
                  <span className="text-[8px] leading-3 tracking-[-0.08px] font-medium uppercase">{item.num}</span>
                  <span className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase"> / {item.label}</span>
                </a>
              ))}
            </div>

            {/* Right: email + clock */}
            <div className="hidden max-[809.98px]:hidden flex items-center gap-6 ml-auto">
              <span className="text-xs leading-4 tracking-[-0.12px] font-medium text-white">Davies@gmail.com</span>
              <span className="text-xs leading-4 tracking-[-0.12px] font-medium text-white">CUP {clock}</span>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="min-[810px]:hidden text-white cursor-pointer relative w-6 h-6 flex items-center justify-center"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className="absolute transition-all duration-300" style={{ opacity: mobileOpen ? 0 : 1, transform: mobileOpen ? 'rotate(90deg) scale(0.75)' : 'rotate(0) scale(1)' }}>
                <Menu size={22} />
              </span>
              <span className="absolute transition-all duration-300" style={{ opacity: mobileOpen ? 1 : 0, transform: mobileOpen ? 'rotate(0) scale(1)' : 'rotate(-90deg) scale(0.75)' }}>
                <X size={22} />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile panel */}
        <div
          className="min-[810px]:hidden overflow-hidden transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ display: 'grid', gridTemplateRows: mobileOpen ? '1fr' : '0fr' }}
        >
          <div className="min-h-0 overflow-hidden px-[18px]">
            <div className="flex flex-col gap-4 pb-6">
              {[
                { num: '01', label: 'Works' },
                { num: '02', label: 'Services' },
                { num: '03', label: 'About' },
                { num: '04', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.num}
                  href={`#${item.label.toLowerCase()}`}
                  className="text-white no-underline text-[28px] leading-8 tracking-[-0.84px] font-medium"
                >
                  {item.num} / {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <div ref={heroRef} className="relative z-[2] h-full flex flex-col justify-end" style={{ maxWidth: 1340, margin: '0 auto', width: '100%' }}>
        <div className="flex flex-col justify-end h-full max-[809.98px]:justify-end max-[809.98px]:items-start max-[809.98px]:gap-[72px] max-[809.98px]:pt-[140px] max-[809.98px]:px-[18px] gap-[150px] pt-[190px] px-[15px]">
          {/* Section 1 - Video Switcher + Availability */}
          <div className="flex w-full max-[809.98px]:flex-col max-[809.98px]:gap-7">
            {/* Switcher */}
            <div className="flex-[4] flex flex-col gap-1">
              {ROLES.map((role, i) => (
                <button
                  key={role}
                  onClick={() => setActiveIndex(i)}
                  className={`role-link text-left cursor-pointer bg-transparent border-none p-0 ${
                    i === activeIndex ? 'opacity-100' : 'opacity-55 hover:opacity-75'
                  }`}
                  style={{ fontFamily: "'Figtree', sans-serif", color: '#fff' }}
                >
                  <span className="text-[8px] leading-3 tracking-[-0.08px] font-medium uppercase">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs leading-4 tracking-[-0.12px] font-medium uppercase"> / {role}</span>
                </button>
              ))}
            </div>

            {/* Availability */}
            <div className="flex-1 flex items-center gap-3 max-[809.98px]:mt-0">
              <div
                className="w-[7px] h-[7px] rounded-full"
                style={{
                  backgroundColor: accentColor,
                  boxShadow: `0 0 6px ${accentColor}, 0 0 12px ${accentColor}66`,
                  animation: 'dotPulse 1.6s ease-in-out infinite',
                }}
              />
              <span className="text-xs leading-4 tracking-[-0.12px] font-medium" style={{ color: '#fff' }}>
                Available for work
              </span>
            </div>
          </div>

          {/* Section 2 - Name + CTA */}
          <div className="flex w-full max-[809.98px]:flex-col max-[809.98px]:gap-8 pb-[60px] max-[809.98px]:pb-11 min-[810px]:gap-7 min-[1200px]:gap-[150px]">
            {/* Name */}
            <div className="flex-[2]">
              <h1
                className={`${revealed ? 'reveal-up' : 'opacity-0'} hero-name font-medium uppercase`}
                style={{
                  fontFamily: "'Figtree', sans-serif",
                  fontSize: 'clamp(68px, 21vw, 80px)',
                  lineHeight: '96px',
                  letterSpacing: '-4.8px',
                  color: '#fff',
                }}
              >
                Viktor<span style={{ color: accentColor }}>.</span>
              </h1>
            </div>

            {/* CTA */}
            <div className="flex-1 max-[809.98px]:pl-0 min-[810px]:pl-6 min-[1200px]:pl-[50px]">
              <p
                className={`${revealed ? 'reveal-right' : 'opacity-0'} text-base leading-6 tracking-[-0.16px] font-medium max-w-[420px]`}
                style={{ fontFamily: "'Figtree', sans-serif", color: '#fff' }}
              >
                I craft bold brands and modern websites with purpose, turning complex ideas into clear, polished digital experiences that make an impact.
              </p>
              <button
                className={`${revealed ? 'reveal-right-delay' : 'opacity-0'} btn-fill-up mt-4 bg-transparent border border-white rounded-full px-6 py-2 text-sm font-medium cursor-pointer`}
                style={{ fontFamily: "'Figtree', sans-serif", color: '#fff' }}
              >
                start a project
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
