import { useRef, useEffect, useState, useCallback } from 'react'
import { ArrowRight } from 'lucide-react'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_090628_7052d8a6-a094-4341-a4a2-ad58493a67a9.mp4'
const CAPTURE_WIDTH = 960
const FPS = 30
const FRAME_INTERVAL = 1000 / FPS

function BoomerangVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<ImageData[]>([])
  const frameIndexRef = useRef(0)
  const directionRef = useRef(1)
  const lastFrameTimeRef = useRef(0)
  const animatingRef = useRef(false)
  const [framesReady, setFramesReady] = useState(false)

  const drawFrame = useCallback((timestamp: number) => {
    if (!canvasRef.current || framesRef.current.length === 0) return

    if (timestamp - lastFrameTimeRef.current >= FRAME_INTERVAL) {
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        const frame = framesRef.current[frameIndexRef.current]
        if (frame) {
          ctx.putImageData(frame, 0, 0)
        }
      }

      frameIndexRef.current += directionRef.current
      if (frameIndexRef.current >= framesRef.current.length - 1) {
        directionRef.current = -1
      } else if (frameIndexRef.current <= 0) {
        directionRef.current = 1
      }

      lastFrameTimeRef.current = timestamp
    }

    if (animatingRef.current) {
      requestAnimationFrame(drawFrame)
    }
  }, [])

  const startPlayback = useCallback(() => {
    animatingRef.current = true
    lastFrameTimeRef.current = 0
    requestAnimationFrame(drawFrame)
  }, [drawFrame])

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    const vw = CAPTURE_WIDTH
    let vh = 0
    let capturing = false
    let lastTime = -1

    const captureFrame = () => {
      if (!video || video.paused || video.ended || !capturing) return

      const time = video.currentTime
      if (time !== lastTime) {
        lastTime = time
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(video, 0, 0, vw, vh)
          framesRef.current.push(ctx.getImageData(0, 0, vw, vh))
        }
      }

      if (video.currentTime < video.duration) {
        requestAnimationFrame(captureFrame)
      } else {
        capturing = false
        video.pause()
        setFramesReady(true)
        startPlayback()
      }
    }

    const onLoaded = () => {
      vh = Math.round((video.videoHeight / video.videoWidth) * vw)
      canvas.width = vw
      canvas.height = vh
      video.currentTime = 0
      capturing = true
      video.play().then(() => {
        requestAnimationFrame(captureFrame)
      })
    }

    video.addEventListener('loadeddata', onLoaded)

    return () => {
      animatingRef.current = false
      video.removeEventListener('loadeddata', onLoaded)
    }
  }, [startPlayback])

  return (
    <div className="absolute inset-0 z-0 scale-[1.15] origin-top overflow-hidden">
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className={`w-full h-full object-cover object-top ${framesReady ? 'hidden' : ''}`}
      />
      <canvas
        ref={canvasRef}
        className={`w-full h-full object-cover object-top ${framesReady ? '' : 'hidden'}`}
      />
    </div>
  )
}

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Company', href: '#company' },
]

const FEATURE_ROWS = [
  { num: '01', label: 'Conversational' },
  { num: '02', label: 'Connected' },
  { num: '03', label: 'Compliant' },
]

export default function Boomerang() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden boomerang" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-10 md:px-14 py-4 sm:py-5">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <svg className="w-6 h-6 text-[#191919]" viewBox="0 0 256 256" fill="currentColor">
              <path d="M 144 256 L 27.598 256 L 144 139.598 Z" />
              <path d="M 256 207.5 L 200 256 L 200 56 L 0 56 L 48 0 L 256 0 Z" />
              <path d="M 0 204.402 L 0 112 L 92.402 112 Z" />
            </svg>
            <span className="font-semibold text-base tracking-tight text-[#191919]">Boomerang</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="text-sm text-[#191919]/70 hover:text-[#191919] transition-colors duration-200">{link.label}</a>
            ))}
          </div>
          <a href="#" className="px-5 py-2.5 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200">Book A Demo</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center overflow-hidden h-screen">
        <BoomerangVideoBg />

        <div className="relative z-10 flex flex-col items-center text-center pt-24 sm:pt-26 md:pt-32 px-4 sm:px-6">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tighter text-[#191919] font-normal">
            Build lasting<br />relationships.
          </h1>
          <p className="max-w-sm sm:max-w-md mt-5 sm:mt-6 md:mt-8 text-sm md:text-base text-[#191919]/70 leading-relaxed">
            Conversational AI platform for modern financial institutions — agents that handle the full borrower lifecycle across email, SMS, and voice.
          </p>
          <a href="#" className="mt-6 sm:mt-8 md:mt-10 px-6 sm:px-8 py-3 sm:py-3.5 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200">
            Book A Demo
          </a>
        </div>

        <div className="relative z-10 mt-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="bg-white/90 backdrop-blur-sm border border-gray-200 border-b-0 pt-8 sm:pt-12 md:pt-16 px-5 sm:px-8 md:px-12 pb-0 shadow-sm">
            <div className="md:grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-16">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">What do we do?</div>
                <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-serif font-normal leading-tight tracking-tight">
                  Conversations that<br className="hidden sm:block" /> build momentum
                </h2>
              </div>
              <div className="mt-4 md:mt-0 md:flex md:items-end">
                <p className="text-sm md:text-[15px] text-[#191919]/70 leading-relaxed">
                  Conversational AI built for regulated financial institutions. Agents that hold a real conversation, plug into the systems you run, and show their work.
                </p>
              </div>
            </div>
            <div className="mt-6 sm:mt-8 md:mt-10 h-px bg-gray-200 w-full" />
            <div className="grid sm:grid-cols-3 gap-2 sm:gap-3 mt-2 pb-6 sm:pb-8 md:pb-10">
              {FEATURE_ROWS.map(row => (
                <a key={row.num} href="#" className="group flex items-center justify-between bg-[#F4F3F3] hover:bg-[#eaeaea] transition-all duration-200 cursor-pointer px-4 sm:px-6 py-3.5 sm:py-4">
                  <div className="flex items-center">
                    <span className="text-[#191919]/40">{row.num}</span>
                    <span className="mx-2 text-[#191919]/30">/</span>
                    <span className="font-medium text-[#191919]">{row.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all duration-200" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
