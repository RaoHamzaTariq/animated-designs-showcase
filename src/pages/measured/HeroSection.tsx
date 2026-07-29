import { useRef, useEffect, useCallback } from 'react'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1280&q=85'
const FRONT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4'
const OVERLAY_IMAGE =
  'https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png'

const SPOTLIGHT_RADIUS = 260

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const maskRef = useRef<HTMLDivElement>(null)

  const cursorRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })
  const gridOffsetRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const hasMovedRef = useRef(false)

  const drawMask = useCallback((cx: number, cy: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const w = window.innerWidth
    const h = window.innerHeight
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }

    ctx.clearRect(0, 0, w, h)

    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, SPOTLIGHT_RADIUS)
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.4, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.6)')
    gradient.addColorStop(0.75, 'rgba(255,255,255,0.35)')
    gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, w, h)

    const dataUrl = canvas.toDataURL()
    if (maskRef.current) {
      maskRef.current.style.maskImage = `url(${dataUrl})`
      maskRef.current.style.webkitMaskImage = `url(${dataUrl})`
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onMove = (e: MouseEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY }
      hasMovedRef.current = true
    }

    const tick = () => {
      const smooth = smoothRef.current
      const target = cursorRef.current
      smooth.x += (target.x - smooth.x) * 0.1
      smooth.y += (target.y - smooth.y) * 0.1

      if (hasMovedRef.current) {
        drawMask(smooth.x, smooth.y)
      }

      // Grid parallax
      const sectionEl = sectionRef.current
      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const dx = (target.x - centerX) * 16
        const dy = (target.y - centerY) * 16
        gridOffsetRef.current.x += (dx - gridOffsetRef.current.x) * 0.06
        gridOffsetRef.current.y += (dy - gridOffsetRef.current.y) * 0.06
        const gridEl = sectionEl.querySelector('.measured-grid') as HTMLElement
        if (gridEl) {
          gridEl.style.transform = `translate(${gridOffsetRef.current.x}px, ${gridOffsetRef.current.y}px)`
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    section.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      section.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [drawMask])

  return (
    <section
      ref={sectionRef}
      className="measured relative w-full h-screen overflow-hidden bg-black"
    >
      {/* Layer 1: Grid Background */}
      <div className="measured-grid absolute inset-0 z-0 opacity-10 pointer-events-none will-change-transform">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="measured-grid-pattern" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#64748b" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#measured-grid-pattern)" />
        </svg>
      </div>

      {/* Layer 2: Background Image */}
      <div
        className="absolute inset-0 z-10 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
      />

      {/* Layer 3: Hero Text */}
      <div className="absolute inset-0 z-20 flex justify-center pointer-events-none">
        <h1
          className="font-helvetica-neue text-white uppercase text-center select-none"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(4.5rem, 16vw, 16rem)',
            lineHeight: 0.9,
            top: 'clamp(5rem, 8vw, 8rem)',
            position: 'absolute',
          }}
        >
          Measured
        </h1>
      </div>

      {/* Layer 4: Overlay Image */}
      <img
        src={OVERLAY_IMAGE}
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-25 pointer-events-none"
        style={{ zIndex: 25 }}
      />

      {/* Layer 5: Spotlight Reveal */}
      <canvas ref={canvasRef} className="hidden" />
      <div
        ref={maskRef}
        className="absolute inset-0 z-30 pointer-events-none"
        style={{ clipPath: 'inset(40% 0 0 0)' }}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          src={FRONT_VIDEO}
        />
      </div>
    </section>
  )
}
