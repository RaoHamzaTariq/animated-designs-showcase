import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import ShinyText from './ShinyText'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact us', href: '#contact', hasArrow: true },
]

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-white" />
      </div>
      <span className="text-white font-semibold text-lg">DesignPro</span>
    </div>
  )
}

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src={VIDEO_URL} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Navbar */}
        <nav className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Logo />

            {/* Desktop Nav Pills */}
            <div className="hidden lg:flex items-center gap-1 border border-gray-700 rounded-full px-3 py-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white/80 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  {link.label}
                  {link.hasArrow && <ArrowRight size={14} className="text-white/60" />}
                </a>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white hover:text-white/80 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  {link.label}
                  {link.hasArrow && <ArrowRight size={14} />}
                </a>
              ))}
            </div>
          </motion.div>
        )}

        {/* Content Area */}
        <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-8 mb-8 lg:mb-16">
            <p className="text-white/80 text-sm md:text-base max-w-xl">
              We deliver transformative programs that empower emerging product designers with cutting-edge expertise and vision to thrive globally.
            </p>
            <p className="text-white/80 text-sm md:text-base lg:text-right lg:self-start">
              8000+ Talented Designers Launched !
            </p>
          </div>

          {/* Hero Heading */}
          <div className="max-w-5xl">
            <p className="text-white/80 text-xs sm:text-sm tracking-tight uppercase mb-4">
              Seats for Next Program Opening Soon
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-medium leading-[0.85] tracking-tighter">
              <span className="text-white">Become</span>
              <br />
              <ShinyText
                text="Product Leader."
                baseColor="#64CEFB"
                shineColor="#ffffff"
                speed={3}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-medium leading-[0.85] tracking-tighter"
              />
            </h1>
          </div>

          {/* CTA Button */}
          <div className="mt-8 lg:mt-12">
            <motion.a
              href="#enroll"
              className="group inline-flex items-center gap-2 bg-black text-white rounded-full px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-medium hover:bg-gray-900 transition-all cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              Apply for Next Enrollment
              <motion.span
                className="inline-flex"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
