import { useEffect, useRef, useState } from 'react'

const BG_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260709_082449_46df5cc4-ad98-4541-9236-a2659c1478a4.png&w=1920&q=85'

const FEATURES = [
  {
    id: 'ease',
    title: 'Built for ease, not urgency',
    description: 'Drift strips away the noise that makes organizing feel draining. Every surface is made to be soft, quiet, and intuitive so you can move forward, not get stuck decoding.',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_102608_5fa1187d-9ac6-44fb-82ab-54376200abc0.mp4',
  },
  {
    id: 'start',
    title: 'The gentlest way to start',
    description: 'Beginning your day should feel natural, not daunting. Drift eases you into motion with subtle cues and a quiet view of what deserves your energy right now.',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260625_174131_395bc785-bb21-4e65-abf6-27c56f0764b6.mp4',
  },
  {
    id: 'focus',
    title: 'Deep, undivided focus',
    description: 'No interruptions, no clutter. Drift holds you in the present task with a stripped-back layout that softens all else until you are truly ready to shift.',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4',
  },
]

function Logo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 256 256" fill="none">
      <path d="M 256 256 L 178 256 C 150.386 256 128 233.614 128 206 L 128 256 L 0 256 L 0 192 C 0 156.654 28.654 128 64 128 C 99.346 128 128 156.654 128 192 L 128 128 L 256 128 Z M 78 0 C 105.614 0 128 22.386 128 50 L 128 0 L 256 0 L 256 64 C 256 99.346 227.346 128 192 128 C 156.654 128 128 99.346 128 64 L 128 128 L 0 128 L 0 0 Z" fill="rgba(255,255,255,0.8)" />
    </svg>
  )
}

export default function FeaturesSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = cardRefs.current.indexOf(entry.target as HTMLDivElement)
          if (idx === -1) return

          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActiveIdx(idx)
          }
        })
      },
      { threshold: [0.15, 0.6] }
    )

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative px-5 md:px-10 lg:px-16 py-20 md:py-40 lg:py-48">
      {/* Fixed Background Image */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />

      {/* Grid Layout */}
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[minmax(400px,460px)_1fr] gap-24 xl:gap-48">
        {/* Left Column (sticky on desktop) */}
        <div className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-between lg:py-32">
          <h2 className="text-white text-2xl sm:text-3xl lg:text-[46px] leading-[1.2] font-normal mb-12 lg:mb-0">
            Software that flows with your mind, not over it
          </h2>

          {/* Feature Nav (hidden below lg) */}
          <div className="hidden lg:flex flex-col gap-2 mb-12">
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                onClick={() => {
                  cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
                className={`text-left px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  activeIdx === i
                    ? 'bg-black/20 text-white'
                    : 'bg-black/20 text-white/40'
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>

          {/* Bottom CTA (hidden below lg) */}
          <div className="hidden lg:block">
            <p className="text-white/70 text-sm font-medium mb-4 max-w-[300px]">
              No noise. No complicated systems. Just your day, gently sorted.
            </p>
            <button className="bg-white text-black text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors cursor-pointer">
              Start for free
            </button>
          </div>
        </div>

        {/* Right Column (scrolling cards) */}
        <div className="flex flex-col gap-24">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.id}
              ref={(el) => { cardRefs.current[i] = el }}
              className="bg-black/20 backdrop-blur-sm rounded-3xl p-6 md:p-10 opacity-0 translate-x-16 transition-all duration-700 ease-out"
              style={{
                animation: `fadeInRight 0.7s ease-out ${i * 0.1}s forwards`,
              }}
            >
              <Logo />
              <h3 className="text-white text-xl md:text-2xl font-medium mt-4 mb-4">
                {feature.title}
              </h3>
              <div className="aspect-video rounded-2xl overflow-hidden bg-black/30 mb-4">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  src={feature.video}
                />
              </div>
              <p className="text-white/60 font-medium text-sm md:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(64px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}
