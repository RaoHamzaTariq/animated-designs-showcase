import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'

const DESIGNS = [
  { id: 'marcus-bennet', title: 'Marcus Bennet', subtitle: 'Editorial Portfolio', description: 'Full-viewport scroll-based editorial with cinematic entrance animations, horizontal marquee, and mobile drawer navigation.', gradient: 'from-neutral-900 to-neutral-800', route: '/marcus-bennet' },
  { id: 'nexova-404', title: 'NEXOVA', subtitle: '404 Error Page', description: 'Full-page 404 with looping background video, glassmorphism button, giant glowing text, and multi-column footer.', gradient: 'from-emerald-900 via-cyan-900 to-blue-950', route: '/nexova-404' },
  { id: 'boomerang', title: 'Boomerang', subtitle: 'AI Platform Landing Page', description: 'Full-viewport marketing page with boomerang video playback, fixed navbar, serif headlines, and anchored info panel.', gradient: 'from-gray-900 to-gray-800', route: '/boomerang' },
  { id: 'axon', title: 'Axon', subtitle: 'Digital Workers Landing Page', description: 'Single full-viewport hero with looping background video, glassmorphic nav pill, serif headline, and Y Combinator badge.', gradient: 'from-indigo-900 to-purple-900', route: '/axon' },
  { id: 'vex', title: 'VEX', subtitle: 'Venture Studio Hero', description: 'Full-viewport hero with looping video, liquid-glass navbar, character-by-character animated heading, and staggered fade-in elements.', gradient: 'from-gray-800 to-gray-900', route: '/vex' },
  { id: 'vault', title: 'Vault', subtitle: 'Password Manager Landing', description: 'Hero section with looping video, Framer Motion animations, slide-in mobile menu, and inline icon heading.', gradient: 'from-purple-900 to-indigo-900', route: '/vault' },
  { id: 'cinematic', title: 'Cinematic', subtitle: 'Movie Streaming Hero', description: 'Full-viewport hero with looping video, bottom blur overlay, liquid-glass buttons, and staggered blur-fade-up animations.', gradient: 'from-slate-900 to-gray-900', route: '/cinematic' },
  { id: 'securify', title: 'Securify', subtitle: 'Data Security SaaS', description: 'Full-viewport hero with looping video, floating pill navbar, giant staggered headline, and stat blocks with diagonal dividers.', gradient: 'from-neutral-800 to-neutral-900', route: '/securify' },
  { id: 'vortx', title: 'V O R T X', subtitle: 'Creative-Tech Studio', description: 'Full-screen hero with looping video, octagonal clip-path buttons, staggered fade-up animations, and 3-column bottom grid.', gradient: 'from-violet-900 to-fuchsia-900', route: '/vortx' },
  { id: 'aethera', title: 'Aethera', subtitle: 'Cinematic Hero', description: 'Fullscreen hero with custom video fade-in/fade-out loop, gradient overlays, Instrument Serif headlines, and fade-rise animations.', gradient: 'from-stone-800 to-stone-900', route: '/aethera' },
  { id: 'mindloop', title: 'Mindloop', subtitle: 'Newsletter Landing Page', description: 'Dark monochrome newsletter landing with HLS video playback, scroll-driven word reveal, glassmorphic components, and multi-section narrative.', gradient: 'from-neutral-900 to-neutral-950', route: '/mindloop' },
  { id: 'sentinel-ai', title: 'SENTINEL AI', subtitle: 'Security Company Landing', description: 'Full-screen dark hero with embedded Spline 3D scene, staggered fade-up animations, Sora typography, and vivid green accent.', gradient: 'from-green-950 to-neutral-950', route: '/sentinel-ai' },
  { id: 'measured', title: 'Measured', subtitle: 'Health Wearable Landing', description: 'Full-screen hero with cursor-following spotlight reveal, layered imagery, frosted-glass nav, and canvas-based mask animation.', gradient: 'from-stone-900 to-neutral-950', route: '/measured' },
  { id: 'neural-kinetics', title: 'NeuralKinetics', subtitle: 'Digital Banking Landing', description: 'Minimal black-and-white hero with full-viewport background video, frosted-glass navbar, staggered entrance animations, and gradient footer.', gradient: 'from-gray-100 to-gray-200', route: '/neural-kinetics' },
  { id: 'foldcraft', title: 'Foldcraft', subtitle: 'Creative Studio Landing', description: 'Fullscreen hero with looping background video, responsive navbar with animated hamburger, mobile menu with blur overlay, and staggered fade-slide-up text.', gradient: 'from-zinc-800 to-zinc-900', route: '/foldcraft' },
  { id: 'tiny-trails', title: 'TinyTrails', subtitle: "Children's Brand 404", description: 'Animated 404 page with orange gradient background, dynamically scaled "404" text, center video with mix-blend, slide-in mobile menu, and playful children\'s brand aesthetic.', gradient: 'from-orange-400 to-amber-400', route: '/tiny-trails' },
  { id: 'rivr', title: 'RIVR', subtitle: 'DeFi Dashboard', description: 'Glassmorphism DeFi hero with looping video background, animated navbar, floating stats card, and faux-cutout corner masks.', gradient: 'from-slate-200 to-slate-300', route: '/rivr' },
  { id: 'drift', title: 'Drift', subtitle: 'ADHD-Friendly Planner', description: 'Calm planner landing with looping video hero, animated hamburger navbar, cream about section, and scroll-driven feature cards with IntersectionObserver.', gradient: 'from-amber-100 to-orange-100', route: '/drift' },
  { id: 'power-ai', title: 'Power AI', subtitle: 'Talent Acquisition Platform', description: 'Dark hero with custom video fade loop, gradient headline, liquid-glass navbar, and infinite scrolling logo marquee.', gradient: 'from-indigo-950 to-purple-950', route: '/power-ai' },
  { id: 'bloom', title: 'Bloom', subtitle: 'AI Floral Design Platform', description: 'Full-screen hero with two-panel split layout, liquid-glass-strong panels, looping video background, and grayscale glassmorphism aesthetic.', gradient: 'from-stone-700 to-stone-900', route: '/bloom' },
  { id: 'designpro', title: 'DesignPro', subtitle: 'Product Design Education Platform', description: 'Full-screen hero with looping video background, circular + pill nav, animated shiny gradient headline, and motion CTA button.', gradient: 'from-sky-900 to-cyan-950', route: '/designpro' },
  { id: 'lumora', title: 'Lumora', subtitle: 'Mindfulness & Focus App', description: 'Cinematic hero with 4 crossfading videos, liquid-glass nav, Instrument Serif typography, and a dynamic video switcher with dark mode on Deep Woods.', gradient: 'from-emerald-950 to-teal-950', route: '/lumora' },
  { id: 'data-transform', title: 'DataTransform', subtitle: 'AI Data Analytics Platform', description: 'Hero with requestAnimationFrame video fade, custom SVG icons, Schibsted Grotesk + Fustat typography, and a blurred search input with credits system.', gradient: 'from-neutral-800 to-zinc-900', route: '/data-transform' },
  { id: 'terra-elix', title: 'TerraElix', subtitle: 'Wellness & Supplements Brand', description: 'Background image hero with word-by-word reveal headline, carousel card panel, responsive product images, and animated 3-panel footer grid.', gradient: 'from-green-950 to-emerald-950', route: '/terra-elix' },
  { id: 'marketeam', title: 'Marketeam', subtitle: 'Marketing Talent Platform', description: 'Full-viewport hero with animated orbit circles visualization, typewriter headline, rotating gradient border buttons, count-up counter, and logo ticker strip.', gradient: 'from-yellow-800 to-amber-950', route: '/marketeam' },
  { id: 'flowpath', title: 'Flowpath', subtitle: 'Wellness Tools SaaS', description: 'Fullscreen video hero with hover-dropdown liquid-glass nav, animated mobile menu, and dual CTA buttons on a dark cinematic background.', gradient: 'from-amber-950 to-stone-950', route: '/flowpath' },
  { id: 'viktor', title: 'Viktor', subtitle: 'Creative Portfolio', description: 'Three crossfading video backgrounds, blob preloading, hover-switchable roles, pulsing availability dot, live clock, reveal animations, and responsive mobile nav.', gradient: 'from-fuchsia-950 to-zinc-950', route: '/viktor' },
  { id: 'synapse-x', title: 'SynapseX', subtitle: 'Neural-AI Interface', description: 'Mouse-scrubbed hero video, Space Mono typography, ScrambleIn/ScrambleText character animations, 3D perspective cinematic text, rotating 4-fold SVG logo, and 5-section landing with smooth scroll.', gradient: 'from-gray-900 to-violet-950', route: '/synapse-x' },
  { id: 'atelier', title: 'Atelier', subtitle: 'Design Agency', description: 'Fullscreen video hero with Instrument Serif headings, animated hamburger with X formation, staggered mobile menu fly-in, and dual CTA buttons with hover arrow translation.', gradient: 'from-stone-800 to-neutral-950', route: '/atelier' },
  { id: 'organic-visions', title: 'Organic Visions', subtitle: 'Cinematic Nature Film', description: 'Video hero with Garamond headings, character-staggered fade animation via useInView, AnimatePresence glass mobile menu, and liquid-glass CTA button with mounted delays.', gradient: 'from-green-950 to-emerald-950', route: '/organic-visions' },
  { id: 'aurai', title: 'Aurai', subtitle: 'AI Wellness Companion', description: 'Fullscreen video hero with Askan Light brand heading, glassmorphism nav pill with pinwheel logo, hamburger toggle mobile menu, inline email form, and feature pills with mobile/desktop responsive placement.', gradient: 'from-teal-950 to-emerald-950', route: '/aurai' },
  { id: 'quietpress', title: 'Quietpress', subtitle: 'Vinyl Record Label', description: 'Boomerang video loop canvas capture with requestVideoFrameCallback, liquid-glass UI, staggered fade-up entrance animations, and an interactive Now Playing widget with Prev/Next/Heart controls.', gradient: 'from-indigo-950 to-violet-950', route: '/quietpress' },
  { id: 'mentality', title: 'Mentality', subtitle: 'Mental Health Platform', description: 'Off-white #EDEEF5 background, Outfit display font heading with inline eye-icon pill, search pill input with arrow button, glassmorphic language switcher, and a fixed gradient navbar with AnimatePresence mobile drawer.', gradient: 'from-[#EDEEF5] to-zinc-100', route: '/mentality' },
  { id: 'mainframe', title: 'Mainframe', subtitle: 'Creative Agency', description: 'Mouse-scrubbed fixed video background, HelveticaNowDisplay typography, useTypewriter hook with blinking cursor, blurred intro label, pill action buttons with copy-to-clipboard, and animated hamburger with bar transform overlay.', gradient: 'from-stone-200 to-stone-100', route: '/mainframe' },
  { id: 'forma', title: 'Forma', subtitle: 'Creative Agency Contact', description: 'Full-screen video hero with glassmorphism nav, Instrument Serif italic accent headline, contact form card with multi-select service chips, social buttons, email link, and submit-to-success state transition.', gradient: 'from-neutral-800 to-stone-900', route: '/forma' },
]

function VideoBackground({ phase }: { phase: 1 | 2 | 3 | 4 | 5 }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const src = {
    1: 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8',
    2: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_064411_9e9d7f84-9277-41f4-ab10-59172d89e6be.mp4',
    3: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4',
    4: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_115139_0fc6bd3d-3631-4d26-ab9b-28293887dcc9.mp4',
    5: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_055001_8e16d972-3b2b-441c-86ad-2901a54682f9.mp4',
  }[phase]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.src = src
    video.load()
    video.play()
  }, [src])

  return <video ref={videoRef} autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover" />
}

const PHASE_LABELS = ['Designs', 'Collection', 'Studio', 'Archive', 'Works']
const PHASE_DOTS = [1, 2, 3, 4, 5]

function getPhase(index: number): 1 | 2 | 3 | 4 | 5 {
  if (index < 5) return 1
  if (index < 10) return 2
  if (index < 15) return 3
  if (index < 20) return 4
  return 5
}

export default function Home() {
  const [index, setIndex] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const wheelLockRef = useRef(false)

  const phase = getPhase(index)

  const goTo = useCallback((dir: 1 | -1) => {
    if (wheelLockRef.current) return
    wheelLockRef.current = true
    setIndex((prev) => Math.max(0, Math.min(DESIGNS.length - 1, prev + dir)))
    setTimeout(() => { wheelLockRef.current = false }, 600)
  }, [])

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (showAll) return
      e.preventDefault()
      if (e.deltaY > 0) goTo(1)
      else if (e.deltaY < 0) goTo(-1)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [goTo, showAll])

  const d = DESIGNS[index]

  const accent = [
    { border: 'border-white/[0.06]', text: 'text-white', sub: 'text-white/30', desc: 'text-white/40', card: (g: string) => `bg-gradient-to-br ${g}` },
    { border: 'border-white/20', text: 'text-white/90', sub: 'text-white/30', desc: 'text-white/50', card: () => 'bg-gray-900/90 backdrop-blur-md' },
    { border: 'border-blue-400/20', text: 'text-blue-100', sub: 'text-blue-300/50', desc: 'text-blue-200/40', card: () => 'bg-gray-800/90 backdrop-blur-md' },
    { border: 'border-purple-400/20', text: 'text-purple-100', sub: 'text-purple-300/50', desc: 'text-purple-200/40', card: () => 'bg-gray-800/95 backdrop-blur-md' },
    { border: 'border-amber-400/20', text: 'text-amber-100', sub: 'text-amber-300/50', desc: 'text-amber-200/40', card: () => 'bg-gray-900/95 backdrop-blur-md' },
  ][phase - 1]

  return (
    <div className="relative h-screen w-full overflow-hidden text-white">
      <VideoBackground phase={phase} />
      <div className={`absolute inset-0 ${phase <= 2 ? 'bg-black/50' : 'bg-black/40'}`} />

      <div className="relative z-10 h-full flex flex-col px-6 sm:px-10 py-8">
        <div className="flex items-center justify-between shrink-0">
          <h1 className="font-hn text-4xl sm:text-5xl font-light tracking-tight">{PHASE_LABELS[phase - 1]}</h1>
          <div className="flex items-center gap-4">
            <span className="text-white/30 text-sm tracking-widest">
              {String(index + 1).padStart(2, '0')} / {String(DESIGNS.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-white/40 hover:text-white text-xs tracking-widest uppercase bg-white/[0.04] hover:bg-white/[0.08] rounded-full px-3 py-1.5 transition-all duration-300 cursor-pointer border-none"
            >
              {showAll ? 'Close' : 'Show all'}
            </button>
          </div>
        </div>

        {!showAll && (
          <>
            <div className="flex-1 flex items-center justify-center overflow-hidden">
              <div className="w-full max-w-[90vw] sm:max-w-md">
                <Link to={d.route} className={`block rounded-2xl border ${accent.border}`}>
                  <div className={`rounded-2xl p-8 sm:p-10 ${accent.card(d.gradient)}`}>
                    <div className={`text-[10px] tracking-[0.2em] uppercase mb-3 ${accent.sub}`}>{d.subtitle}</div>
                    <h2 className={`font-hn text-3xl sm:text-4xl font-light mb-3 ${accent.text}`}>{d.title}</h2>
                    <p className={`text-sm max-w-md leading-relaxed ${accent.desc}`}>{d.description}</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 pb-2 shrink-0">
              {PHASE_DOTS.map((p) => (
                <span key={p} className={`h-1.5 rounded-full ${phase === p ? 'w-4 bg-white/40' : 'w-1.5 bg-white/20'}`} />
              ))}
            </div>

            <div className="text-center text-white/20 text-xs tracking-widest pb-2 shrink-0">SCROLL TO EXPLORE</div>
          </>
        )}

        {showAll && (
          <div className="flex-1 overflow-y-auto py-4 -mx-2 px-2 scrollbar-hide">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DESIGNS.map((d, i) => {
                const cardPhase = getPhase(i)
                const a = [
                  { border: 'border-white/[0.06]', text: 'text-white', sub: 'text-white/30', desc: 'text-white/40', card: (g: string) => `bg-gradient-to-br ${g}` },
                  { border: 'border-white/20', text: 'text-white/90', sub: 'text-white/30', desc: 'text-white/50', card: () => 'bg-gray-900/90 backdrop-blur-md' },
                  { border: 'border-blue-400/20', text: 'text-blue-100', sub: 'text-blue-300/50', desc: 'text-blue-200/40', card: () => 'bg-gray-800/90 backdrop-blur-md' },
                  { border: 'border-purple-400/20', text: 'text-purple-100', sub: 'text-purple-300/50', desc: 'text-purple-200/40', card: () => 'bg-gray-800/95 backdrop-blur-md' },
                  { border: 'border-amber-400/20', text: 'text-amber-100', sub: 'text-amber-300/50', desc: 'text-amber-200/40', card: () => 'bg-gray-900/95 backdrop-blur-md' },
                ][cardPhase - 1]
                return (
                  <Link key={d.id} to={d.route} className={`block rounded-xl border ${a.border} hover:brightness-110 transition-all duration-300`}>
                    <div className={`rounded-xl p-4 ${a.card(d.gradient)}`}>
                      <div className={`text-[9px] tracking-[0.2em] uppercase mb-1 ${a.sub}`}>{d.subtitle}</div>
                      <h2 className={`font-hn text-base font-light ${a.text}`}>{d.title}</h2>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
