import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const DESIGNS = [
  {
    id: 'marcus-bennet',
    title: 'Marcus Bennet',
    subtitle: 'Editorial Portfolio',
    description: 'Full-viewport scroll-based editorial with cinematic entrance animations, horizontal marquee, and mobile drawer navigation.',
    gradient: 'from-neutral-900 to-neutral-800',
    route: '/marcus-bennet',
  },
  {
    id: 'nexova-404',
    title: 'NEXOVA',
    subtitle: '404 Error Page',
    description: 'Full-page 404 with looping background video, glassmorphism button, giant glowing text, and multi-column footer.',
    gradient: 'from-emerald-900 via-cyan-900 to-blue-950',
    route: '/nexova-404',
  },
  {
    id: 'boomerang',
    title: 'Boomerang',
    subtitle: 'AI Platform Landing Page',
    description: 'Full-viewport marketing page with boomerang video playback, fixed navbar, serif headlines, and anchored info panel.',
    gradient: 'from-gray-900 to-gray-800',
    route: '/boomerang',
  },
  {
    id: 'axon',
    title: 'Axon',
    subtitle: 'Digital Workers Landing Page',
    description: 'Single full-viewport hero with looping background video, glassmorphic nav pill, serif headline, and Y Combinator badge.',
    gradient: 'from-indigo-900 to-purple-900',
    route: '/axon',
  },
  {
    id: 'vex',
    title: 'VEX',
    subtitle: 'Venture Studio Hero',
    description: 'Full-viewport hero with looping video, liquid-glass navbar, character-by-character animated heading, and staggered fade-in elements.',
    gradient: 'from-gray-800 to-gray-900',
    route: '/vex',
  },
  {
    id: 'vault',
    title: 'Vault',
    subtitle: 'Password Manager Landing',
    description: 'Hero section with looping video, Framer Motion animations, slide-in mobile menu, and inline icon heading.',
    gradient: 'from-purple-900 to-indigo-900',
    route: '/vault',
  },
  {
    id: 'cinematic',
    title: 'Cinematic',
    subtitle: 'Movie Streaming Hero',
    description: 'Full-viewport hero with looping video, bottom blur overlay, liquid-glass buttons, and staggered blur-fade-up animations.',
    gradient: 'from-slate-900 to-gray-900',
    route: '/cinematic',
  },
  {
    id: 'securify',
    title: 'Securify',
    subtitle: 'Data Security SaaS',
    description: 'Full-viewport hero with looping video, floating pill navbar, giant staggered headline, and stat blocks with diagonal dividers.',
    gradient: 'from-neutral-800 to-neutral-900',
    route: '/securify',
  },
  {
    id: 'vortx',
    title: 'V O R T X',
    subtitle: 'Creative-Tech Studio',
    description: 'Full-screen hero with looping video, octagonal clip-path buttons, staggered fade-up animations, and 3-column bottom grid.',
    gradient: 'from-violet-900 to-fuchsia-900',
    route: '/vortx',
  },
  {
    id: 'aethera',
    title: 'Aethera',
    subtitle: 'Cinematic Hero',
    description: 'Fullscreen hero with custom video fade-in/fade-out loop, gradient overlays, Instrument Serif headlines, and fade-rise animations.',
    gradient: 'from-stone-800 to-stone-900',
    route: '/aethera',
  },
  {
    id: 'mindloop',
    title: 'Mindloop',
    subtitle: 'Newsletter Landing Page',
    description: 'Dark monochrome newsletter landing with HLS video playback, scroll-driven word reveal, glassmorphic components, and multi-section narrative.',
    gradient: 'from-neutral-900 to-neutral-950',
    route: '/mindloop',
  },
  {
    id: 'sentinel-ai',
    title: 'SENTINEL AI',
    subtitle: 'Security Company Landing',
    description: 'Full-screen dark hero with embedded Spline 3D scene, staggered fade-up animations, Sora typography, and vivid green accent.',
    gradient: 'from-green-950 to-neutral-950',
    route: '/sentinel-ai',
  },
  {
    id: 'measured',
    title: 'Measured',
    subtitle: 'Health Wearable Landing',
    description: 'Full-screen hero with cursor-following spotlight reveal, layered imagery, frosted-glass nav, and canvas-based mask animation.',
    gradient: 'from-stone-900 to-neutral-950',
    route: '/measured',
  },
  {
    id: 'neural-kinetics',
    title: 'NeuralKinetics',
    subtitle: 'Digital Banking Landing',
    description: 'Minimal black-and-white hero with full-viewport background video, frosted-glass navbar, staggered entrance animations, and gradient footer.',
    gradient: 'from-gray-100 to-gray-200',
    route: '/neural-kinetics',
  },
  {
    id: 'foldcraft',
    title: 'Foldcraft',
    subtitle: 'Creative Studio Landing',
    description: 'Fullscreen hero with looping background video, responsive navbar with animated hamburger, mobile menu with blur overlay, and staggered fade-slide-up text.',
    gradient: 'from-zinc-800 to-zinc-900',
    route: '/foldcraft',
  },
  {
    id: 'tiny-trails',
    title: 'TinyTrails',
    subtitle: 'Children\'s Brand 404',
    description: 'Animated 404 page with orange gradient background, dynamically scaled "404" text, center video with mix-blend, slide-in mobile menu, and playful children\'s brand aesthetic.',
    gradient: 'from-orange-400 to-amber-400',
    route: '/tiny-trails',
  },
]

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-3xl w-full">
        <h1
          className={`font-hn text-5xl sm:text-7xl font-light tracking-tight mb-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Designs
        </h1>
        <p
          className={`text-white/40 text-sm sm:text-base mb-16 max-w-md transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          A collection of animated website designs. Pick one to explore.
        </p>

        <div className="grid gap-4 sm:gap-6">
          {DESIGNS.map((design, i) => {
            const delay = mounted ? `${200 + i * 120}ms` : '0ms'
            return (
              <Link
                key={design.id}
                to={design.route}
                className={`group block rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: delay }}
              >
                <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${design.gradient} p-8 sm:p-10`}>
                  <div className="relative z-10">
                    <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-3">{design.subtitle}</div>
                    <h2 className="font-hn text-3xl sm:text-4xl font-light text-white mb-3 group-hover:pl-2 transition-all duration-500">
                      {design.title}
                    </h2>
                    <p className="text-white/40 text-sm max-w-md leading-relaxed">
                      {design.description}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
