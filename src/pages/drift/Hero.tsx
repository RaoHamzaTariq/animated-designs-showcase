import Navbar from './Navbar'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260711_090308_1dd0cea7-f9ba-4db4-8147-c7d746061c9e.mp4'

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden mb-[-25px]">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src={VIDEO_URL}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-12 md:pb-16 px-6">
        <div className="text-center">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-normal text-white leading-[1.1] tracking-tight mb-2">
            Own your time
          </h1>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-normal text-white leading-[1.1] tracking-tight mb-6">
            without{' '}
            <em
              className="not-italic"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
            >
              the stress
            </em>
          </h1>

          <p className="text-white/80 text-sm md:text-base font-medium max-w-[420px] mx-auto mb-8">
            Drift is a calm, ADHD-friendly planner that turns scattered ideas into a clear path
          </p>

          <div className="inline-flex items-center bg-black/25 backdrop-blur-md rounded-xl pl-6 pr-1 py-1 gap-4">
            <span className="hidden sm:inline text-white text-sm font-medium">
              No noise. No complicated systems. Just your day, gently sorted.
            </span>
            <span className="sm:hidden text-white text-sm font-medium">
              No noise. Just your day, gently sorted.
            </span>
            <button className="bg-white text-black text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors cursor-pointer">
              Start for free
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
