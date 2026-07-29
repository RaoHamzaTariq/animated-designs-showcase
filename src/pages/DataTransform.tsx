import { useRef, useCallback } from 'react'
import { ChevronDown, ArrowUp, Star, SparkleAI, Paperclip, Microphone, Search } from './icons'

const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4'

const FADE_DURATION = 250
const FADE_OUT_THRESHOLD = 0.55

function useVideoFade() {
  const animFrameRef = useRef<number>(0)
  const fadingOutRef = useRef(false)
  const fadeEndRef = useRef(0)
  const opacityRef = useRef(1)
  const videoElRef = useRef<HTMLVideoElement | null>(null)

  const cancelAnim = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current)
      animFrameRef.current = 0
    }
  }, [])

  const fadeTo = useCallback((from: number, to: number, dur: number) => {
    const el = videoElRef.current
    if (!el) return
    const start = performance.now()
    const delta = to - from

    function step(now: number) {
      const t = Math.min((now - start) / dur, 1)
      const val = from + delta * t
      el!.style.opacity = String(val)
      opacityRef.current = val
      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step)
      }
    }

    cancelAnim()
    animFrameRef.current = requestAnimationFrame(step)
  }, [cancelAnim])

  const fadeIn = useCallback(() => {
    fadingOutRef.current = false
    fadeTo(opacityRef.current, 1, FADE_DURATION)
  }, [fadeTo])

  const fadeOut = useCallback(() => {
    if (fadingOutRef.current) return
    fadingOutRef.current = true
    fadeTo(opacityRef.current, 0, FADE_DURATION)
  }, [fadeTo])

  const handleTimeUpdate = useCallback(() => {
    const el = videoElRef.current
    if (!el || !el.duration || fadingOutRef.current) return
    if (el.currentTime >= fadeEndRef.current) {
      fadeOut()
    }
  }, [fadeOut])

  const handleEnded = useCallback(() => {
    const el = videoElRef.current
    if (!el) return
    el.style.opacity = '0'
    opacityRef.current = 0
    fadingOutRef.current = false
    setTimeout(() => {
      el.currentTime = 0
      el.play()
      fadeIn()
    }, 100)
  }, [fadeIn])

  const handleLoadedMeta = useCallback(() => {
    const el = videoElRef.current
    if (!el || !el.duration) return
    fadeEndRef.current = Math.max(el.duration - FADE_OUT_THRESHOLD, 0)
  }, [])

  const handlePlay = useCallback(() => {
    fadingOutRef.current = false
    fadeIn()
  }, [fadeIn])

  const setVideoRef = useCallback((el: HTMLVideoElement | null) => {
    videoElRef.current = el
    if (el) {
      el.style.opacity = '0'
      opacityRef.current = 0
    }
  }, [])

  return { videoRef: setVideoRef, handleTimeUpdate, handleEnded, handleLoadedMeta, handlePlay }
}

export default function DataTransform() {
  const { videoRef, handleTimeUpdate, handleEnded, handleLoadedMeta, handlePlay } = useVideoFade()

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-white"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop={false}
        playsInline
        className="absolute top-0 left-1/2 -translate-x-1/2 object-cover"
        style={{
          width: '115%',
          height: '115%',
          objectPosition: 'center top',
        }}
        onLoadedMetadata={handleLoadedMeta}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={handlePlay}
        src={VIDEO_SRC}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Nav */}
        <nav className="w-full" style={{ padding: '16px 120px' }}>
          <div className="flex items-center justify-between">
            <span
              className="text-black select-none"
              style={{
                fontFamily: "'Schibsted Grotesk', sans-serif",
                fontWeight: 600,
                fontSize: 24,
                letterSpacing: '-1.44px',
              }}
            >
              Logoipsum
            </span>

            <div className="hidden lg:flex items-center gap-8">
              {['Platform', 'Features', 'Projects', 'Community', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-black flex items-center gap-1 hover:opacity-70 transition-opacity no-underline"
                  style={{
                    fontFamily: "'Schibsted Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: 16,
                    letterSpacing: '-0.2px',
                  }}
                >
                  {item}
                  {item === 'Features' && <ChevronDown />}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                className="cursor-pointer"
                style={{
                  width: 82,
                  height: 40,
                  fontFamily: "'Schibsted Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: 16,
                  letterSpacing: '-0.2px',
                  background: 'transparent',
                  border: 'none',
                  color: '#000',
                }}
              >
                Sign Up
              </button>
              <button
                className="text-white rounded-[6px] cursor-pointer"
                style={{
                  width: 101,
                  height: 40,
                  fontFamily: "'Schibsted Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: 16,
                  letterSpacing: '-0.2px',
                  backgroundColor: '#000',
                  border: 'none',
                }}
              >
                Log In
              </button>
            </div>
          </div>
        </nav>

        {/* Hero - mt[-50px] */}
        <div className="flex-1 flex flex-col items-center justify-center" style={{ marginTop: -50 }}>
          {/* Badge */}
          <div className="flex items-center gap-2 mb-[34px]">
            <div
              className="flex items-center gap-1.5 rounded-full px-3 py-1"
              style={{ backgroundColor: '#0e1311' }}
            >
              <Star />
              <span
                className="text-white text-xs"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: 14, lineHeight: '20px' }}
              >
                New
              </span>
            </div>
            <div
              className="flex items-center rounded-full px-3 py-1"
              style={{ backgroundColor: '#f8f8f8' }}
            >
              <span
                className="text-black"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: 14, lineHeight: '20px' }}
              >
                Discover what's possible
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1
            className="text-center text-black mx-auto"
            style={{
              fontFamily: "'Fustat', sans-serif",
              fontWeight: 700,
              fontSize: 80,
              letterSpacing: '-4.8px',
              lineHeight: 1,
              maxWidth: 736,
            }}
          >
            Transform Data Quickly
          </h1>

          {/* Subtitle */}
          <p
            className="text-center mx-auto mb-[44px]"
            style={{
              fontFamily: "'Fustat', sans-serif",
              fontWeight: 500,
              fontSize: 20,
              letterSpacing: '-0.4px',
              color: '#505050',
              maxWidth: 736,
              width: 542,
              lineHeight: 1.4,
            }}
          >
            Upload your information and get powerful insights right away. Work smarter and achieve goals
            effortlessly.
          </p>

          {/* Search Box */}
          <div
            className="w-full"
            style={{
              maxWidth: 728,
              borderRadius: 18,
              backgroundColor: 'rgba(0,0,0,0.24)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: 16,
              height: 200,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Top row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    fontFamily: "'Schibsted Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: 12,
                    color: '#fff',
                  }}
                >
                  60/450 credits
                </span>
                <button
                  className="rounded-md px-2 py-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(90,225,76,0.89)',
                    border: 'none',
                    fontFamily: "'Schibsted Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: 12,
                    color: '#000',
                    lineHeight: '18px',
                  }}
                >
                  Upgrade
                </button>
              </div>
              <div className="flex items-center gap-1">
                <SparkleAI />
                <span
                  style={{
                    fontFamily: "'Schibsted Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: 12,
                    color: '#fff',
                  }}
                >
                  Powered by GPT-4o
                </span>
              </div>
            </div>

            {/* Input area */}
            <div
              className="flex items-center gap-2 rounded-xl px-4 py-2"
              style={{ backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              <input
                type="text"
                placeholder="Type question..."
                className="flex-1 bg-transparent border-none outline-none"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 16,
                  color: '#000',
                }}
              />
              <button
                className="rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  width: 36,
                  height: 36,
                  backgroundColor: '#000',
                  border: 'none',
                  flexShrink: 0,
                }}
              >
                <ArrowUp />
              </button>
            </div>

            {/* Bottom row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {[
                  { icon: Paperclip, label: 'Attach' },
                  { icon: Microphone, label: 'Voice' },
                  { icon: Search, label: 'Prompts' },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-md cursor-pointer"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.15)',
                      border: 'none',
                      fontFamily: "'Schibsted Grotesk', sans-serif",
                      fontWeight: 500,
                      fontSize: 12,
                      color: '#fff',
                    }}
                  >
                    <Icon />
                    {label}
                  </button>
                ))}
              </div>
              <span
                style={{
                  fontFamily: "'Schibsted Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.6)',
                }}
              >
                0/3,000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
