import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowLeft } from 'lucide-react'

const BG_IMAGE = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85'
const PORTRAIT_IMAGE = 'https://stone-expand-60400629.figma.site/_assets/v11/8da570354e86aa0d44ac3e4aa335a72c8e750d68.png'

const NAV_ITEMS = ['Story', 'Jobs', 'Message']
const SOCIAL_ITEMS = ['Instagram', 'TikTok', 'YouTube']

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

export default function MarcusBennet() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const [showScrollHint, setShowScrollHint] = useState(true)

  const story = useScrollReveal()
  const jobs = useScrollReveal()
  const message = useScrollReveal()

  const toggleDrawer = useCallback(() => {
    setDrawerOpen(prev => !prev)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) setShowScrollHint(false)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToNext = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="bg-black text-cream font-hn">
      {/* Back to Home */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-[60] flex items-center gap-2 text-cream/50 hover:text-cream text-xs tracking-wide transition-colors duration-300"
      >
        <ArrowLeft size={14} />
        <span>All Designs</span>
      </Link>

      {/* SECTION 1 — HERO */}
      <section ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden">
        <img src={BG_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover anim-fade-in" />

        <div className="absolute inset-x-0 top-[16vh] sm:top-[14vh] z-10 overflow-hidden anim-fade-up" style={{ animationDelay: '500ms' }}>
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] sm:text-[26vh] leading-none text-cream">
            <span className="pr-[6vw]">Marcus &mdash; Bennet</span>
            <span className="pr-[6vw]">Marcus &mdash; Bennet</span>
          </div>
        </div>

        <div className="absolute inset-x-6 sm:inset-x-10 bottom-[5.5rem] sm:bottom-28 z-10 h-0.5 bg-cream anim-line" style={{ animationDelay: '1200ms' }} />

        <footer className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-5 sm:px-10 sm:pb-8 text-xs sm:text-sm leading-relaxed font-hn text-cream sm:z-10">
          <div className="anim-fade-up" style={{ animationDelay: '1400ms' }}>
            <div>Visuals Composer</div>
            <div>Digital Crafter</div>
            <div>Obsessed by The Office</div>
          </div>
          <div className="text-right anim-fade-up" style={{ animationDelay: '1550ms' }}>
            <div>A homage to</div>
            <div>Marcus Holloway</div>
          </div>
        </footer>

        <img
          src={PORTRAIT_IMAGE}
          alt="Portrait"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none z-20 anim-rise-in"
          style={{ animationDelay: '300ms' }}
        />

        <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <a href="#" className="font-hn text-lg tracking-wide text-cream anim-fade-up" style={{ animationDelay: '800ms' }}>Marcus</a>
          <div className="hidden sm:flex items-start gap-16 lg:gap-24">
            <span className="text-sm text-cream anim-fade-up" style={{ animationDelay: '900ms' }}>2025</span>
            <nav className="flex flex-col gap-0.5 text-sm text-cream">
              {NAV_ITEMS.map((item, i) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:opacity-60 transition-opacity duration-300 anim-fade-up" style={{ animationDelay: `${1000 + i * 80}ms` }}>{item}</a>
              ))}
            </nav>
            <div className="flex flex-col gap-0.5 text-sm text-cream">
              {SOCIAL_ITEMS.map((item, i) => (
                <a key={item} href="#" className="hover:opacity-60 transition-opacity duration-300 anim-fade-up" style={{ animationDelay: `${1150 + i * 80}ms` }}>{item}</a>
              ))}
            </div>
          </div>
        </header>

        <button
          onClick={scrollToNext}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-30 text-cream/60 hover:text-cream transition-all duration-500 ${showScrollHint ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
          aria-label="Scroll down"
        >
          <ArrowDown size={28} strokeWidth={1.5} className="animate-bounce" />
        </button>

        <button onClick={toggleDrawer} className="sm:hidden fixed top-6 right-6 z-50 h-10 w-10 flex flex-col items-center justify-center gap-1.5 anim-fade-up" style={{ animationDelay: '900ms' }} aria-label="Open menu">
          <span className={`block h-4 w-6 bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${drawerOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block h-4 w-6 bg-cream transition-opacity duration-300 ${drawerOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-4 w-6 bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${drawerOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>

        <div className={`sm:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={toggleDrawer} />

        <div className={`sm:hidden fixed inset-y-0 right-0 z-40 w-[80%] max-w-sm bg-[#141414] px-8 py-10 transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <button onClick={toggleDrawer} className={`absolute right-6 top-6 text-cream transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${drawerOpen ? 'rotate-0 opacity-100 delay-300' : 'rotate-90 opacity-0'}`} aria-label="Close menu">
            <X size={26} strokeWidth={1.5} />
          </button>
          <div className={`mt-16 mb-6 text-xs tracking-[0.2em] uppercase text-cream/50 transition-all duration-500 ${drawerOpen ? 'opacity-100 translate-y-0 delay-[250ms]' : 'opacity-0 translate-y-4'}`}>Site Index</div>
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item, i) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setDrawerOpen(false)} className={`text-4xl text-cream transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${drawerOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: drawerOpen ? `${300 + i * 80}ms` : '0ms' }}>{item}</a>
            ))}
          </nav>
          <div className={`mt-12 mb-4 text-xs tracking-[0.2em] uppercase text-cream/50 transition-all duration-500 ${drawerOpen ? 'opacity-100 translate-y-0 delay-500' : 'opacity-0 translate-y-4'}`}>Find Me</div>
          <div className="flex flex-wrap gap-4 text-sm text-cream">
            {SOCIAL_ITEMS.map((item, i) => (
              <a key={item} href="#" className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${drawerOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: drawerOpen ? `${550 + i * 60}ms` : '0ms' }}>{item}</a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 — STORY */}
      <section id="story" ref={story.ref} className="relative min-h-screen w-full flex items-center bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-24 sm:py-32">
          <div className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${story.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="text-xs tracking-[0.3em] uppercase text-cream/40 mb-8">01 &mdash; Story</div>
            <h2 className="font-hn text-4xl sm:text-6xl lg:text-7xl leading-[1.1] text-cream mb-8">Crafting visual<br />narratives that<br />resonate.</h2>
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-16 mt-12">
              <p className="text-cream/60 leading-relaxed text-sm sm:text-base">With over a decade of experience in visual direction and digital composition, I transform abstract concepts into compelling visual stories. Every frame, every pixel serves a purpose &mdash; to evoke, to connect, to endure.</p>
              <p className="text-cream/60 leading-relaxed text-sm sm:text-base">From editorial campaigns to digital-first brand identities, my work sits at the intersection of cinematic craft and contemporary design. Based in New York, working globally.</p>
            </div>
          </div>
        </div>
        <div className={`absolute left-6 sm:left-10 top-0 w-px h-full bg-cream/10 transition-all duration-1500 ease-out ${story.isVisible ? 'scale-y-100' : 'scale-y-0'}`} style={{ transformOrigin: 'top' }} />
      </section>

      {/* SECTION 3 — JOBS */}
      <section id="jobs" ref={jobs.ref} className="relative min-h-screen w-full flex items-center bg-black">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-24 sm:py-32 w-full">
          <div className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${jobs.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="text-xs tracking-[0.3em] uppercase text-cream/40 mb-8">02 &mdash; Jobs</div>
            <h2 className="font-hn text-4xl sm:text-6xl lg:text-7xl leading-[1.1] text-cream mb-16">Selected work.</h2>
          </div>
          <div className="space-y-1">
            {[
              { title: 'Vogue Italia', year: '2024', role: 'Art Direction' },
              { title: 'Apple Vision Pro', year: '2024', role: 'Visual Design' },
              { title: 'Nike ACG', year: '2023', role: 'Creative Direction' },
              { title: 'The New York Times', year: '2023', role: 'Editorial Design' },
              { title: 'Spotify Wrapped', year: '2022', role: 'Motion & Identity' },
            ].map((job, i) => (
              <div key={job.title} className={`group flex items-baseline justify-between py-5 sm:py-6 border-b border-cream/10 hover:border-cream/30 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${jobs.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: jobs.isVisible ? `${200 + i * 100}ms` : '0ms' }}>
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="text-cream/30 text-xs sm:text-sm font-mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-hn text-2xl sm:text-4xl lg:text-5xl text-cream group-hover:pl-4 transition-all duration-500">{job.title}</span>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-cream/40 text-sm">{job.role}</div>
                  <div className="text-cream/30 text-xs mt-1">{job.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — MESSAGE / CONTACT */}
      <section id="message" ref={message.ref} className="relative min-h-screen w-full flex items-center bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-24 sm:py-32 w-full">
          <div className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${message.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="text-xs tracking-[0.3em] uppercase text-cream/40 mb-8">03 &mdash; Message</div>
            <h2 className="font-hn text-4xl sm:text-6xl lg:text-7xl leading-[1.1] text-cream mb-8">Let's create<br />something.</h2>
            <p className="text-cream/60 leading-relaxed text-sm sm:text-base max-w-lg mb-12">Available for select projects, creative direction commissions, and collaborations. If you have an idea that deserves visual excellence, let's talk.</p>
          </div>
          <div className={`grid sm:grid-cols-2 gap-12 sm:gap-24 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${message.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div>
              <div className="text-xs tracking-[0.2em] uppercase text-cream/40 mb-4">Email</div>
              <a href="mailto:hello@marcusbennet.com" className="font-hn text-xl sm:text-2xl text-cream hover:opacity-60 transition-opacity duration-300">hello@marcusbennet.com</a>
            </div>
            <div>
              <div className="text-xs tracking-[0.2em] uppercase text-cream/40 mb-4">Socials</div>
              <div className="flex flex-col gap-2">
                {SOCIAL_ITEMS.map(item => (
                  <a key={item} href="#" className="font-hn text-xl sm:text-2xl text-cream hover:opacity-60 transition-opacity duration-300">{item}</a>
                ))}
              </div>
            </div>
          </div>
          <div className={`mt-24 sm:mt-32 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-1000 delay-500 ${message.isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="text-xs text-cream/30">&copy; 2025 Marcus Bennet. All rights reserved.</div>
            <a href="#" className="text-xs text-cream/30 hover:text-cream/60 transition-colors duration-300">Back to top &uarr;</a>
          </div>
        </div>
      </section>
    </div>
  )
}
