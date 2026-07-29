import { Download, Sparkles, Wand2, BookOpen, ArrowRight, Menu } from 'lucide-react'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4'

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-white/80 transition-colors hover:scale-105 transition-transform">
      {children}
    </a>
  )
}

function TwitterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export default function Hero() {
  return (
    <div className="bloom overflow-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <div className="relative min-h-screen w-full">
        {/* Background Video */}
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0" src={VIDEO_URL} />

        {/* Content - Two Panel Split */}
        <div className="relative z-10 flex flex-row min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {/* Left Panel - w-[52%] */}
          <div className="relative w-full lg:w-[52%] min-h-screen">
            {/* liquid-glass-strong overlay */}
            <div className="liquid-glass-strong absolute inset-4 lg:inset-6 rounded-3xl" />

            {/* Content */}
            <div className="relative z-20 flex flex-col h-full px-6 lg:px-10">
              {/* Nav */}
              <nav className="flex items-center justify-between py-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white font-bold text-sm">B</div>
                  <span className="text-white font-semibold text-2xl tracking-tighter">bloom</span>
                </div>
                <div className="liquid-glass rounded-full flex items-center gap-2 px-4 py-2 cursor-pointer hover:scale-105 transition-transform">
                  <Menu size={16} className="text-white" />
                  <span className="text-white text-sm font-medium">Menu</span>
                </div>
              </nav>

              {/* Hero Center */}
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center text-white font-bold text-3xl mb-6">B</div>

                <h1 className="text-6xl lg:text-7xl font-medium tracking-[-0.05em] text-white leading-[1.05]">
                  Innovating the<br />
                  spirit of{' '}
                  <em className="not-italic" style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: 'rgba(255,255,255,0.8)' }}>
                    bloom AI
                  </em>
                </h1>

                <div className="mt-8 mb-8">
                  <button className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-3 text-white text-base font-medium hover:scale-105 active:scale-95 transition-transform cursor-pointer">
                    <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                      <Download size={16} className="text-white" />
                    </div>
                    Explore Now
                  </button>
                </div>

                <div className="flex items-center gap-3 flex-wrap justify-center">
                  {['Artistic Gallery', 'AI Generation', '3D Structures'].map((label) => (
                    <span key={label} className="liquid-glass rounded-full px-5 py-2 text-xs text-white/80 cursor-pointer hover:scale-105 transition-transform">
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Quote */}
              <div className="pb-8 flex flex-col items-start">
                <span className="text-xs tracking-widest uppercase text-white/50 mb-3">VISIONARY DESIGN</span>
                <p className="text-white text-lg leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif" }}>We imagined a realm</span>{' '}
                  <em className="not-italic" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>with no ending.</em>
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="w-8 h-px bg-white/30" />
                  <span className="text-xs tracking-widest text-white/60" style={{ fontFamily: "'Poppins', sans-serif" }}>MARCUS AURELIO</span>
                  <span className="w-8 h-px bg-white/30" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - w-[48%] desktop only */}
          <div className="hidden lg:flex lg:w-[48%] flex-col min-h-screen p-6">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="liquid-glass rounded-full flex items-center gap-3 px-5 py-2">
                <SocialIcon><TwitterIcon /></SocialIcon>
                <SocialIcon><LinkedinIcon /></SocialIcon>
                <SocialIcon><InstagramIcon /></SocialIcon>
                <div className="w-px h-6 bg-white/10 mx-1" />
                <ArrowRight size={16} className="text-white/60 hover:text-white transition-colors" />
              </div>
              <div className="liquid-glass rounded-full flex items-center gap-2 px-5 py-2 cursor-pointer hover:scale-105 transition-transform">
                <Sparkles size={16} className="text-white" />
                <span className="text-white text-sm font-medium">Account</span>
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Community Card */}
            <div className="liquid-glass rounded-3xl p-6 w-56 mb-8 hover:scale-105 transition-transform cursor-pointer">
              <h3 className="text-white text-lg font-medium mb-2">Enter our ecosystem</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Join a community of digital botanists and AI gardeners shaping the future of flora.
                </p>
            </div>

            {/* Bottom Feature Section */}
            <div className="liquid-glass rounded-[2.5rem] p-4 mt-auto">
              <div className="flex gap-3 mb-3">
                <div className="flex-1 liquid-glass rounded-3xl p-4 hover:scale-[1.02] transition-transform cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                    <Wand2 size={20} className="text-white" />
                  </div>
                  <h4 className="text-white text-sm font-medium">Processing</h4>
                  <p className="text-white/50 text-xs mt-1">Real-time AI rendering</p>
                </div>
                <div className="flex-1 liquid-glass rounded-3xl p-4 hover:scale-[1.02] transition-transform cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                    <BookOpen size={20} className="text-white" />
                  </div>
                  <h4 className="text-white text-sm font-medium">Growth Archive</h4>
                  <p className="text-white/50 text-xs mt-1">Pattern library</p>
                </div>
              </div>

              <div className="liquid-glass rounded-3xl p-4 flex items-center gap-4 hover:scale-[1.02] transition-transform cursor-pointer">
                <div className="w-24 h-16 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                  <span className="text-white/40 text-xs text-center leading-tight px-1">hero<br />flowers</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-sm font-medium">Advanced Plant Sculpting</h4>
                  <p className="text-white/50 text-xs mt-0.5">AI-generated botanical structures</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-white/20 transition-colors cursor-pointer shrink-0">
                  <span className="text-lg font-light leading-none">+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
