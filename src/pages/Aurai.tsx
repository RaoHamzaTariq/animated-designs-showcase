import { useState } from 'react'
import { Menu, X } from 'lucide-react'

function PinwheelLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M 228 0 C 172.772 0 128 44.772 128 100 L 128 0 L 0 0 L 0 28 C 0 83.228 44.772 128 100 128 L 0 128 L 0 256 L 28 256 C 83.228 256 128 211.228 128 156 L 128 256 L 256 256 L 256 228 C 256 172.772 211.228 128 156 128 L 256 128 L 256 0 Z" />
    </svg>
  )
}

export default function Aurai() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) alert(`Email registered: ${email.trim()}`)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden font-inter" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: '80% center' }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260618_174853_aac61aa2-0f3f-4cf1-bc78-7f657dd11164.mp4"
      />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col px-4 sm:px-10 lg:px-12 py-4 sm:py-8">
        {/* Nav */}
        <nav className="flex items-center justify-between">
          <div className="flex items-center bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 px-4 py-2.5 sm:px-6 sm:py-4">
            <PinwheelLogo className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
            <span className="font-askan text-white text-base sm:text-xl tracking-wide ml-2">Aurai</span>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="ml-4 sm:ml-32 md:ml-64 lg:ml-96 text-white cursor-pointer bg-transparent border-none p-1"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <button className="hidden sm:block bg-white text-gray-900 font-medium text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity cursor-pointer border-none">
            Join the list
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="sm:hidden absolute top-[4.5rem] left-4 right-4 bg-black/30 backdrop-blur-xl rounded-2xl p-5 border border-white/10 z-20">
            <div className="flex flex-col gap-4">
              {['Story', 'Benefits', 'Connect'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-white no-underline text-sm font-light">
                  {item}
                </a>
              ))}
              <button className="w-full bg-white text-gray-900 font-medium text-sm py-3 rounded-full cursor-pointer border-none">
                Join the list
              </button>
            </div>
          </div>
        )}

        {/* Mobile spacer */}
        <div className="flex-1 sm:hidden" />

        {/* Main Content */}
        <div className="flex flex-col sm:flex-1 sm:flex-row sm:items-end pb-4 sm:pb-12 lg:pb-16 sm:mt-auto">
          {/* Left */}
          <div className="flex-1">
            <h1
              className="font-askan text-white leading-[1.05] tracking-tight max-w-[700px]"
              style={{
                fontSize: 'clamp(2rem, 8vw, 5.5rem)',
              }}
            >
              Your calm is always within.
            </h1>

            <p className="text-white/70 text-xs sm:text-base md:text-lg max-w-[520px] leading-relaxed mt-3 sm:mt-4">
              Aurai is your always-on wellness companion. Built by leading therapists, it brings you the care and clarity right when you need it.
            </p>

            <form onSubmit={handleSubmit} className="relative w-full max-w-[480px] mt-4 sm:mt-6">
              <div className="bg-black/30 backdrop-blur-md rounded-full border border-white/10 flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-transparent text-white px-4 sm:px-6 py-3 sm:py-4 text-sm outline-none border-none placeholder:text-white/40"
                />
                <button
                  type="submit"
                  className="bg-white text-gray-900 text-xs sm:text-sm font-medium px-3 sm:px-6 py-2 sm:py-3 rounded-full mr-1.5 cursor-pointer border-none hover:opacity-90 transition-opacity"
                >
                  Join the list
                </button>
              </div>
            </form>

            {/* Mobile-only feature pills */}
            <div className="flex sm:hidden flex-wrap gap-2 mt-2">
              {['Smart Therapy', 'Real-time Healing', 'Insights into outcomes'].map((label) => (
                <span
                  key={label}
                  className="bg-black/30 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/10"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Desktop feature pills */}
          <div className="hidden sm:flex flex-col items-end gap-2 self-end">
            {['Smart Therapy', 'Real-time Healing', 'Insights into outcomes'].map((label) => (
              <span
                key={label}
                className="bg-black/30 backdrop-blur-md text-white text-xs sm:text-sm px-4 py-2 rounded-full border border-white/10"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
