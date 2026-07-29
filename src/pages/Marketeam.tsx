import { useState, useEffect } from 'react'

const LOGOS = [
  'https://polo-pecan-73837341.figma.site/_assets/v11/1e7b0e6fcc016cd28aec5c68990118b8c54c35a5.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/3eac03c183db2ae080d910159211c14843398b61.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/17705a4c0023a0e5a99154dfb10582adbbf4260b.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/0e5f442b09dc5c248e3e60d40a65505fb1887228.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/63f99030ceb459e3c9ab9e429cfa2353491d3816.svg',
]

const NAV_ITEMS = ['Your Team', 'Solutions', 'Blog', 'Pricing']

const ORBITS_DATA = [
  { size: 353, dur: '30s', dir: 'left', label: 'Orbit 1' },
  { size: 501, dur: '40s', dir: 'right', label: 'Orbit 2' },
  { size: 649, dur: '50s', dir: 'right', label: 'Orbit 3' },
  { size: 797, dur: '60s', dir: 'left', label: 'Orbit 4' },
]

interface AvatarData {
  orbitIdx: number
  angle: number
  radius: number
  size: number
  url: string
  round: boolean
  glow: string
  delay: number
}

const AVATARS_DATA: AvatarData[] = [
  { orbitIdx: 0, angle: 270, radius: 176.5, size: 58, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/aa51718fb3af3637e6d666b6543fc27a175fada6.png', round: false, glow: '#A068FF', delay: 0.6 },
  { orbitIdx: 1, angle: 60, radius: 250.5, size: 58, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/ca755f7f93c1126fb8bdbf99ab364a33aa9ab272.png', round: true, glow: '#FFD700', delay: 0.9 },
  { orbitIdx: 1, angle: 180, radius: 250.5, size: 78, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/dc01064c7093dcc32674876ee3cf5e41c4a485c6.png', round: false, glow: '#FF69B4', delay: 1.2 },
  { orbitIdx: 1, angle: 300, radius: 250.5, size: 58, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/d5470a58b02388336141575048720f19a50de832.png', round: false, glow: '#4169E1', delay: 1.5 },
  { orbitIdx: 2, angle: 130, radius: 324.5, size: 88, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/018736aa5d0275c4ce56cfebaf2ae3007d81ca1e.png', round: false, glow: '#FF69B4', delay: 1.7 },
  { orbitIdx: 3, angle: 30, radius: 398.5, size: 58, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/c76d8a0b99676de31c014344bfaf75bad090758d.png', round: false, glow: '#A068FF', delay: 1.9 },
  { orbitIdx: 3, angle: 95, radius: 398.5, size: 88, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/7b1b5f039de7b54cc9913e96c1923c3b15a157fa.png', round: false, glow: '#FF8C00', delay: 2.1 },
  { orbitIdx: 3, angle: 220, radius: 398.5, size: 88, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/9ae171d8895199349755c43fbff00e122221a027.png', round: false, glow: '#FF69B4', delay: 2.3 },
  { orbitIdx: 3, angle: 320, radius: 398.5, size: 58, url: 'https://polo-pecan-73837341.figma.site/_assets/v11/926c9eb7b4bc1df846fa0e39f0b0dc3fefd80671.png', round: false, glow: '#A068FF', delay: 2.5 },
]

const HEADLINE = "Unlock Top Marketing Talent You Thought Was Out of Reach -- Now Just One Click Away!"

function useCountUp(target: number, duration: number, delay: number) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const timer = setTimeout(() => {
      const startTime = performance.now()
      const animate = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(eased * target))
        if (progress < 1) requestAnimationFrame(animate)
      }
      requestAnimationFrame(animate)
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [target, duration, delay])
  return value
}

function TypewriterHeading() {
  const [visibleCount, setVisibleCount] = useState(0)
  const [done, setDone] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(true)

  useEffect(() => {
    const start = setTimeout(() => {
      let i = 0
      const interval = setInterval(() => {
        i++
        setVisibleCount(i)
        if (i >= HEADLINE.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, 35)
      return () => clearInterval(interval)
    }, 400)
    return () => clearTimeout(start)
  }, [])

  useEffect(() => {
    if (!done) {
      const blink = setInterval(() => setCursorVisible((p) => !p), 530)
      return () => clearInterval(blink)
    }
  }, [done])

  return (
    <h1
      style={{
        fontFamily: "'Urbanist', sans-serif",
        fontWeight: 600,
        fontSize: 'clamp(28px, 5vw, 64px)',
        lineHeight: 'clamp(32px, 5vw, 64px)',
        letterSpacing: '-1.5px',
        color: '#000',
      }}
    >
      <span style={{ color: '#000' }}>{HEADLINE.slice(0, Math.min(visibleCount, 67))}</span>
      <span style={{ color: '#fff' }}>{HEADLINE.slice(67, visibleCount)}</span>
      {!done && (
        <span style={{ color: '#A068FF', opacity: cursorVisible ? 1 : 0, transition: 'opacity 0.1s', marginLeft: 2 }}>
          |
        </span>
      )}
    </h1>
  )
}

function AvatarFlyIn({ avatar }: { avatar: AvatarData }) {
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), avatar.delay * 1000)
    return () => clearTimeout(timer)
  }, [avatar.delay])

  return (
    <div
      style={{
        width: avatar.size,
        height: avatar.size,
        borderRadius: avatar.round ? '50%' : 20,
        overflow: 'hidden',
        boxShadow: `0 0 20px ${avatar.glow}66, 0 0 40px ${avatar.glow}33`,
        transform: entered ? 'scale(1) rotate(0deg)' : 'scale(0.3) rotate(-180deg)',
        opacity: entered ? 1 : 0,
        filter: entered ? 'blur(0)' : 'blur(8px)',
        transition: 'transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.6s, filter 0.6s',
      }}
    >
      <img src={avatar.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  )
}

function AvatarOnOrbit({ avatar }: { avatar: AvatarData }) {
  const orbit = ORBITS_DATA[avatar.orbitIdx]
  const halfSize = orbit.size / 2
  const spinKey = `${orbit.dir === 'left' ? 'spin-left' : 'spin-right'}-${orbit.dur.replace('s', '')}`
  const counterKey = `${orbit.dir === 'left' ? 'counter-spin-right' : 'counter-spin-left'}-${orbit.dur.replace('s', '')}`

  const posStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: `translate(-50%, -50%) rotate(${avatar.angle}deg) translateY(-${halfSize}px)`,
    animation: `${spinKey} ${orbit.dur} linear infinite`,
  }

  const counterStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transform: `translateY(-${avatar.radius - halfSize}px)`,
    animation: `${counterKey} ${orbit.dur} linear infinite`,
  }

  return (
    <div style={posStyle}>
      <div style={counterStyle}>
        <AvatarFlyIn avatar={avatar} />
      </div>
    </div>
  )
}

export default function Marketeam() {
  const count = useCountUp(20, 2000, 1.2)

  return (
    <div
      className="marketeam relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: 'url(https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_111401_56af5012-2263-45d3-849a-8688084d7c2a.png) center center / cover no-repeat',
      }}
    >
      <div style={{ padding: '24px 24px 0', maxWidth: 1480, margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <header className="animate-fade-down">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 lg:gap-10">
              <img src="https://polo-pecan-73837341.figma.site/_assets/v11/17ae538989a509947a8de3892c644664895e69b1.png" alt="Marketeam" style={{ height: 32 }} />
              <div className="hidden md:flex items-center gap-6 lg:gap-10">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="relative no-underline after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-full after:h-[1px] after:bg-black after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: 15, color: '#000' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 lg:gap-5">
              <a
                href="#login"
                className="relative no-underline after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-full after:h-[1px] after:bg-white after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 15, color: '#fff' }}
              >
                Log In
              </a>
              <div className="btn-border-wrap" style={{ borderRadius: 50 }}>
                <button
                  className="btn-fill cursor-pointer border-none"
                  style={{
                    borderRadius: 50,
                    padding: '12px 26px',
                    backgroundColor: '#000',
                    color: '#fff',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: 15,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col lg:flex-row items-center justify-between gap-8" style={{ marginTop: 40 }}>
          {/* Left */}
          <div className="animate-fade-up w-full lg:w-auto lg:flex-1" style={{ maxWidth: 600 }}>
            <TypewriterHeading />

            <div style={{ marginTop: 32, animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 3.2s both' }}>
              <div className="btn-border-wrap" style={{ borderRadius: 50, display: 'inline-block' }}>
                <button
                  className="btn-fill btn-fill-right cursor-pointer border-none flex items-center gap-2"
                  style={{
                    borderRadius: 50,
                    padding: '14px 28px',
                    backgroundColor: '#060218',
                    color: '#fff',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: 16,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  Start Project
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M5 13L13 5M13 5H7M13 5V11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

            <div
              className="flex items-center gap-3"
              style={{ marginLeft: 'clamp(150px, 20vw, 290px)', marginTop: 40, animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 3.6s both' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 20L9 8L19 12L5 20Z" fill="#A068FF"/>
                <path d="M9 8L19 12L5 20" stroke="#A068FF" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              <span
                style={{
                  backgroundColor: '#A068FF',
                  color: '#fff',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: 16,
                  padding: '8px 16px',
                  borderRadius: 20,
                }}
              >
                David
              </span>
            </div>
          </div>

          {/* Right - Circles */}
          <div
            className="animate-scale-in shrink-0"
            style={{
              width: 'clamp(300px, 55vw, 720px)',
              height: 'clamp(300px, 55vw, 720px)',
              position: 'relative',
              margin: '20px auto',
            }}
          >
            {/* Orbit rings */}
            {ORBITS_DATA.map((o) => (
              <div
                key={o.label}
                className="orbit-border"
                style={{
                  width: o.size,
                  height: o.size,
                  top: '50%',
                  left: '50%',
                  marginTop: -(o.size / 2),
                  marginLeft: -(o.size / 2),
                  position: 'absolute',
                  animation: `${o.dir === 'left' ? 'spin-left' : 'spin-right'}-${o.dur.replace('s', '')} ${o.dur} linear infinite`,
                }}
              />
            ))}

            {/* Avatars */}
            {AVATARS_DATA.map((av, i) => (
              <AvatarOnOrbit avatar={av} key={i} />
            ))}

            {/* Center text */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                zIndex: 20,
              }}
            >
              <div style={{ fontFamily: "'Urbanist', sans-serif", fontWeight: 500, fontSize: 'clamp(32px, 6vw, 64px)', color: '#A068FF' }}>
                {count}k+
              </div>
              <div style={{ fontFamily: "'Urbanist', sans-serif", fontWeight: 600, fontSize: 'clamp(10px, 1.5vw, 16px)', color: '#000' }}>
                Specialists
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Logo Ticker */}
      <div className="ticker-mask" style={{ marginTop: 'auto', padding: '20px 0', overflow: 'hidden', animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.6s both' }}>
        <div className="ticker-track flex items-center" style={{ gap: 64, width: 'fit-content' }}>
          {[...Array(4)].map((_, rep) => (
            <div key={rep} className="flex items-center" style={{ gap: 64 }}>
              {LOGOS.map((url, i) => (
                <img key={`${rep}-${i}`} src={url} alt="" style={{ width: 137, height: 40, objectFit: 'contain' }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
