import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Plans', href: '#plans' },
  { label: 'Security', href: '#security' },
  { label: 'About', href: '#about' },
]

export default function Axon() {
  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col" style={{ fontFamily: "'Inter', sans-serif", color: '#1B133C' }}>
      {/* Back to Home */}
      <Link
        to="/"
        className="fixed top-4 left-4 md:left-6 z-[60] flex items-center gap-2 text-[#1B133C]/50 hover:text-[#1B133C] text-xs tracking-wide transition-colors duration-200"
      >
        <ArrowLeft size={14} />
        <span>All Designs</span>
      </Link>

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 z-0 w-full h-[130%] object-cover object-top"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260714_113715_c7e0daa0-8bdd-4486-a2da-040901f8f0ea.mp4"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center pt-4 md:pt-6">
        {/* Navigation Pill */}
        <nav className="bg-white/70 backdrop-blur-md rounded-xl px-4 md:px-6 py-3 shadow-sm flex items-center gap-6">
          <a href="#" className="flex items-center gap-2">
            <svg className="w-6 h-6" viewBox="0 0 256 256" fill="#1B133C">
              <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z" />
              <path d="M 256 128 L 128 128 L 0 0 L 128 0 Z" />
            </svg>
          </a>
          <div className="hidden sm:flex items-center gap-5">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="text-sm font-medium text-[#1B133C]/80 hover:text-[#1B133C] transition-colors duration-200">
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Hero Content */}
        <div className="flex flex-col items-center text-center mt-8 md:mt-16 px-4">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-xl border border-[#1B133C]/10 bg-white/70 backdrop-blur-sm px-4 py-2 text-sm font-medium">
            <div className="bg-orange-500 rounded w-5 h-5 flex items-center justify-center text-white font-bold text-xs">Y</div>
            <span>Funded by Y Combinator</span>
          </div>

          {/* Heading */}
          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-[#1B133C] max-w-4xl">
            Deploy digital workers<br />for mundane workflows
          </h1>

          {/* Subtitle */}
          <p className="mt-5 sm:mt-6 max-w-3xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1B133C]/70">
            Eliminate your tedious browser work and 10x your team's capacity. Put intelligent agents on every routine process so you grow faster and deliver more for clients — effortlessly.
          </p>

          {/* CTA Button */}
          <a
            href="#"
            className="mt-7 sm:mt-8 rounded-xl bg-[#FEFEFE] px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-semibold text-[#1B133C] shadow-[0px_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.2)] transition-all duration-300"
          >
            Get Early Access
          </a>
        </div>
      </div>
    </div>
  )
}
