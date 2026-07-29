import { useRef, useEffect } from 'react'
import Navbar from './Navbar'
import LogoMarquee from './LogoMarquee'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let raf: number
    let fadingIn = true
    let opacity = 0
    const step = 0.02 // ~0.5s fade at 60fps

    const tick = () => {
      if (fadingIn) {
        opacity = Math.min(opacity + step, 1)
        if (opacity >= 1) fadingIn = false
      } else {
        opacity = Math.max(opacity - step, 0)
        if (opacity <= 0) {
          video.currentTime = 0
          video.play()
          fadingIn = true
        }
      }
      video.style.opacity = String(opacity)
      raf = requestAnimationFrame(tick)
    }

    video.addEventListener('play', () => {
      fadingIn = true
      opacity = 0
      raf = requestAnimationFrame(tick)
    })

    video.addEventListener('ended', () => {
      cancelAnimationFrame(raf)
      video.style.opacity = '0'
      setTimeout(() => {
        video.currentTime = 0
        video.play()
      }, 100)
    })

    video.play()

    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="powerai relative w-full min-h-screen flex flex-col overflow-visible">
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0 }}
          src={VIDEO_URL}
        />
      </div>

      {/* Blurred overlay shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[984px] h-[527px] opacity-90 bg-gray-950 blur-[82px] pointer-events-none" />

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-center relative z-10 px-8">
        <div className="text-center">
          <h1
            className="font-normal leading-[1.02] tracking-[-0.024em]"
            style={{
              fontFamily: "'General Sans', sans-serif",
              fontSize: 'clamp(80px, 15vw, 220px)',
              color: 'hsl(var(--foreground))',
            }}
          >
            Power{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(to left, #6366f1, #a855f7, #fcd34d)',
              }}
            >
              AI
            </span>
          </h1>

          <p
            className="text-lg leading-8 max-w-md mx-auto mt-[9px] opacity-80"
            style={{ color: 'hsl(var(--hero-sub))' }}
          >
            The most powerful AI ever deployed<br />in talent acquisition
          </p>

          <button
            className="liquid-glass mt-[25px] px-[29px] py-[24px] text-sm font-medium rounded-full transition-all hover:scale-105 cursor-pointer"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            Schedule a Consult
          </button>
        </div>
      </div>

      {/* Logo Marquee */}
      <LogoMarquee />
    </section>
  )
}
