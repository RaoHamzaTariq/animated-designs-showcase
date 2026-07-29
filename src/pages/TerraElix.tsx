import { useState, useEffect } from 'react'
import { Search, ShoppingBag, CornerUpLeft, Menu, X, ArrowUpRight, FlaskConical, Leaf, Droplets, Sun } from 'lucide-react'

const BG_IMAGE = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_110248_b62f758d-f68c-4045-a7b4-91771d6d0a0f.png&w=1280&q=85'

const NAV_LINKS = ['About', 'Products', 'Promotions', 'Contact']

const CARDS_DATA = [
  { icon: FlaskConical, bg: 'bg-black', text: 'Experience our newly enhanced natural formula' },
  { icon: Leaf, bg: 'bg-emerald-800', text: 'Pure organic ingredients sourced sustainably' },
  { icon: Droplets, bg: 'bg-cyan-800', text: 'Advanced bioavailability for maximum absorption' },
  { icon: Sun, bg: 'bg-amber-700', text: 'Clinically tested for daily energy & vitality' },
]

function Word({ word, dim, delay }: { word: string; dim: boolean; delay: number }) {
  return (
    <span className="word-reveal-wrap" style={{ animationDelay: `${delay}s` }}>
      <span
        className={`animate-word-reveal inline-block ${dim ? 'text-white/45' : 'text-white'}`}
        style={{ animationDelay: `${delay}s` }}
      >
        {word}
      </span>
    </span>
  )
}

export default function TerraElix() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCard, setActiveCard] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % CARDS_DATA.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="terra-elix relative min-h-screen flex flex-col overflow-hidden bg-black" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />

      {/* Navbar */}
      <nav className="relative z-20 px-5 sm:px-8 lg:px-10 py-4 lg:py-5 animate-fade-in">
        <div className="flex items-center justify-between max-w-[1920px] mx-auto">
          <span
            className="text-white animate-slide-left delay-200 select-none"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 30, letterSpacing: '-0.05em' }}
          >
            TerraElix
          </span>

          <div className="hidden md:flex items-center gap-10 animate-fade-in delay-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/90 hover:text-white transition-colors no-underline"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 18 }}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 lg:gap-4 animate-slide-right delay-300">
            <Search size={20} strokeWidth={1.5} className="text-white cursor-pointer" />
            <ShoppingBag size={20} strokeWidth={1.5} className="text-white cursor-pointer" />
            <CornerUpLeft size={20} strokeWidth={1.5} className="text-white cursor-pointer hidden sm:inline-block" />
            <img
              src="https://polo-pecan-73837341.figma.site/_assets/v11/ca8093996e970200cbcf8bde8744175e52da5a79.png"
              alt="avatar"
              className="w-8 h-8 lg:w-10 lg:h-10 rounded-full object-cover"
            />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/90 z-30 flex flex-col items-center justify-center gap-8 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-2xl no-underline hover:opacity-70 transition-opacity"
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      {/* Hero Content */}
      <section className="relative z-10 flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-10 max-w-[1920px] mx-auto w-full">
        <h1
          className="leading-[50px] sm:leading-[72px] md:leading-[95px] lg:leading-[110px] xl:leading-[125px]"
          style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, letterSpacing: '-0.05em' }}
        >
          <span className="text-[48px] sm:text-[80px] md:text-[110px] lg:text-[130px] xl:text-[155px]">
            <Word word="The" dim={false} delay={0.3} />
            {' '}
            <Word word="Power" dim={false} delay={0.4} />
            {' '}
            <Word word="of" dim delay={0.5} />
            <br className="hidden sm:block" />
            {' '}
            <Word word="Nature" dim delay={0.6} />
            {' '}
            <Word word="in" dim delay={0.7} />
            {' '}
            <Word word="Every" dim={false} delay={0.8} />
            <br />
            <Word word="Capsule" dim={false} delay={0.9} />
            <img
              src="https://polo-pecan-73837341.figma.site/_assets/v11/6a7de4fbe9c9e2315040607320a9ff5e93117bf4.png"
              alt=""
              className="hidden sm:inline-block align-middle ml-2 lg:ml-4 animate-scale-in delay-1000"
              style={{ height: 'clamp(60px, 10vw, 160px)', width: 'auto' }}
            />
          </span>
        </h1>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 lg:gap-[50px] mt-8 sm:mt-12 lg:mt-[75px] animate-fade-up delay-600">
          <button
            className="w-full sm:w-[240px] md:w-[280px] lg:w-[310px] h-14 sm:h-16 lg:h-[72px] bg-black text-white rounded-md flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 transition-opacity border-none"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 'clamp(1rem, 2vw, 1.5rem)', letterSpacing: '-0.03em' }}
          >
            Explore Now
            <ArrowUpRight size={22} strokeWidth={1.5} />
          </button>
          <p
            className="text-white max-w-[310px]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)', lineHeight: 1.45, letterSpacing: '-0.03em' }}
          >
            Discover our new plant-based supplements for daily balance and clean energy.
          </p>
        </div>
      </section>

      {/* Mobile/Tablet Product Image */}
      <div className="relative z-10 lg:hidden animate-scale-in delay-800">
        <img
          src="https://polo-pecan-73837341.figma.site/_assets/v11/50ad042b3cd48a2e120ea3ba17c8cfeaf3cc334c.png"
          alt="TerraElix product"
          className="w-[180%] sm:w-[151%] max-w-[1296px] object-contain mx-auto drop-shadow-2xl"
          style={{ marginBottom: '-180px', marginTop: -40 }}
        />
      </div>

      {/* Desktop Floating Product */}
      <img
        src="https://polo-pecan-73837341.figma.site/_assets/v11/50ad042b3cd48a2e120ea3ba17c8cfeaf3cc334c.png"
        alt=""
        className="hidden lg:block absolute z-0 animate-scale-in delay-700"
        style={{
          width: 'clamp(600px, 80vw, 1412px)',
          height: 'auto',
          bottom: '-10%',
          right: 'clamp(-400px, -20vw, -100px)',
        }}
      />

      {/* 3-Panel Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[2fr_1fr_2fr] w-full">
        {/* Panel 1 */}
        <div className="relative bg-[#ECEDEC] px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-14 overflow-hidden animate-fade-up delay-900" style={{ minHeight: 240 }}>
          <div className="relative z-10">
            <p
              className="max-w-[350px]"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 400,
                fontSize: 'clamp(1.5rem, 3vw, 2.1875rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.05em',
              }}
            >
              Start your personalized path to natural balance
            </p>
            <a
              href="#"
              className="underline inline-block mt-4"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', letterSpacing: '-0.03em', color: '#000' }}
            >
              Personal Assessment
            </a>
          </div>
          <img
            src="https://polo-pecan-73837341.figma.site/_assets/v11/6736cbe6e26afa2cd7c04a91892a79f7640785b5.png"
            alt=""
            className="absolute right-0 bottom-0 h-full mix-blend-multiply"
          />
        </div>

        {/* Panel 2 - Carousel */}
        <div className="relative bg-[#FEFDF9] px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-14 animate-fade-up delay-1000" style={{ minHeight: 240 }}>
          <div className="relative h-full flex flex-col justify-between">
            <div className="relative min-h-[100px]">
              {CARDS_DATA.map((card, i) => {
                const Icon = card.icon
                const isActive = i === activeCard
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-3 sm:gap-4 transition-all duration-500 ${
                      isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
                    }`}
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${card.bg}`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <p
                      className="text-black/80"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
                        lineHeight: 1.2,
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {card.text}
                    </p>
                  </div>
                )
              })}
            </div>
            {/* Dots */}
            <div className="flex items-center gap-2 mt-6">
              {CARDS_DATA.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${i === activeCard ? 'bg-black' : 'bg-black/20'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Panel 3 */}
        <div className="relative bg-black px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-14 animate-fade-up delay-1100" style={{ minHeight: 240 }}>
          <div className="flex items-center gap-4 sm:gap-5 lg:gap-6 h-full">
            <img
              src="https://polo-pecan-73837341.figma.site/_assets/v11/30e8f38d1f993c357a3be2721557fc899d5640fc.png"
              alt=""
              className="w-[120px] h-[82px] sm:w-[160px] sm:h-[110px] lg:w-[208px] lg:h-[142px] object-contain"
            />
            <div>
              <p
                className="text-white"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: 'clamp(1.5rem, 3vw, 2.1875rem)',
                  letterSpacing: '-0.05em',
                }}
              >
                +14K
              </p>
              <p
                className="text-white/60"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
                  lineHeight: 1.2,
                }}
              >
                People have already optimized their wellness
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
