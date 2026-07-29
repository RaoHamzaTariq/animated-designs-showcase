import { motion } from 'motion/react'

const EYE_ICON = (
  <span className="inline-flex items-center justify-center w-[16px] md:w-[42px] lg:w-[62px] align-middle border-[2px] border-[#1a1a1a] rounded-full mx-1 md:mx-2" style={{ aspectRatio: '1' }}>
    <span className="w-2 h-2 rounded-full bg-[#1a1a1a]" />
  </span>
)

export default function Hero() {
  return (
    <section className="relative min-h-[110vh] sm:min-h-[140vh] w-full flex flex-col items-center justify-start overflow-hidden bg-bg-base font-sans antialiased text-zinc-900">
      {/* Video wrapper */}
      <div className="absolute top-[15vh] sm:top-[20vh] left-0 w-full h-[95vh] sm:h-[120vh] z-0 pointer-events-none">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-100">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4" type="video/mp4" />
        </video>
        {/* Blend gradient */}
        <div className="absolute top-0 left-0 w-full h-24 sm:h-32 bg-gradient-to-b from-bg-base to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-7xl w-full mx-auto px-8 md:px-16 lg:px-20 relative z-10 grid grid-cols-12 gap-x-4 md:gap-x-8 mt-[30vh] sm:mt-[35vh] md:mt-[38vh]">
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          <motion.h1
            className="text-[clamp(1.75rem,6vw,4.5rem)] leading-[1.15] font-display font-medium tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#1a1a1a]">Remix: Mentality offers</span>{' '}
            <span className="text-[#8e8e8e]">information</span>
            <br />
            <span className="text-[#8e8e8e]">and resources to help you manage</span>
            <br />
            <span className="text-[#8e8e8e]">your {EYE_ICON} mental wellbeing.</span>
          </motion.h1>

          <motion.div
            className="mt-6 sm:mt-8 md:mt-10 max-w-lg"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="bg-white rounded-[6px] border border-black/[0.05] p-1 pl-4 flex items-center shadow-sm">
              <input
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent text-sm text-zinc-700 outline-none border-none placeholder:text-zinc-400"
              />
              <button className="bg-[#1a1a1a] text-white w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-none hover:opacity-90 transition-opacity">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Language pill */}
      <div className="absolute right-4 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-10 hidden md:block">
        <button className="bg-white/70 backdrop-blur-md border border-white/30 rounded-full px-3 py-1.5 text-[11px] text-zinc-600 tracking-wide cursor-pointer hover:bg-white/90 transition-colors">
          pl &mdash; en
        </button>
      </div>

      {/* Bottom anchors */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-8 md:left-12 z-10 text-[11px] text-zinc-400 tracking-wide">
        2024
      </div>
      <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-8 md:right-12 z-10 text-[11px] text-zinc-400 tracking-wide">
        mental health tools
      </div>
    </section>
  )
}
