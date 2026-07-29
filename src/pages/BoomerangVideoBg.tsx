import { useEffect, useRef } from 'react'

export default function BoomerangVideoBg({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<ImageData[]>([])
  const playingRef = useRef(false)
  const dirRef = useRef(1)
  const idxRef = useRef(0)
  const rafRef = useRef(0)

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let captureWidth = 960
    let frames: ImageData[] = []
    let capturing = false

    const capCanvas = document.createElement('canvas')
    const capCtx = capCanvas.getContext('2d')

    const startBoomerang = () => {
      capturing = false
      framesRef.current = frames
      if (frames.length < 2) return

      const { width, height } = canvas
      canvas.width = width
      canvas.height = height

      idxRef.current = 0
      dirRef.current = 1
      playingRef.current = true

      const fps = 30
      const interval = 1000 / fps
      let last = performance.now()

      const loop = (now: number) => {
        if (!playingRef.current) return
        const delta = now - last
        if (delta >= interval) {
          last = now - (delta % interval)
          const frame = frames[idxRef.current]
          if (frame) ctx.putImageData(frame, 0, 0)

          idxRef.current += dirRef.current
          if (idxRef.current >= frames.length - 1) {
            dirRef.current = -1
          } else if (idxRef.current <= 0) {
            dirRef.current = 1
          }
        }
        rafRef.current = requestAnimationFrame(loop)
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const onFrame = () => {
      if (!capturing || !video || !capCtx) return
      const scale = Math.min(captureWidth / video.videoWidth, 1)
      const w = Math.round(video.videoWidth * scale)
      const h = Math.round(video.videoHeight * scale)
      capCanvas.width = w
      capCanvas.height = h
      capCtx.drawImage(video, 0, 0, w, h)
      const imgData = capCtx.getImageData(0, 0, w, h)
      frames.push(imgData)
    }

    const onEnded = () => {
      video.style.display = 'none'
      canvas.style.display = 'block'
      startBoomerang()
    }

    video.addEventListener('ended', onEnded)

    if ('requestVideoFrameCallback' in video) {
      video.requestVideoFrameCallback(function cb() {
        onFrame()
        video.requestVideoFrameCallback(cb)
      })
    } else {
      const fallbackInterval = setInterval(onFrame, 33)
      ;(video as HTMLVideoElement & Record<string, unknown>).dataset!.fallbackInterval = String(fallbackInterval)
    }

    video.play().then(() => {
      capturing = true
    })

    return () => {
      playingRef.current = false
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener('ended', onEnded)
      const fi = video.dataset.fallbackInterval
      if (fi) clearInterval(Number(fi))
    }
  }, [src])

  return (
    <div className="absolute inset-0 z-0 scale-[1.08] origin-center overflow-hidden">
      <video
        ref={videoRef}
        muted
        playsInline
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover"
        src={src}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ display: 'none', objectFit: 'cover' }}
      />
    </div>
  )
}
