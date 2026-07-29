import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Globe, Mail, X } from 'lucide-react'
import Hls from 'hls.js'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4'
const MISSION_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4'
const SOLUTION_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4'
const HLS_URL = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

const NAV_LINKS = ['Home', 'How It Works', 'Philosophy', 'Use Cases']

const PLATFORMS = [
  { name: 'ChatGPT', desc: 'Conversational AI that answers questions, generates content, and helps you think through complex topics.', icon: '🤖' },
  { name: 'Perplexity', desc: 'AI-powered search engine that provides sourced answers with real-time web research capabilities.', icon: '🔍' },
  { name: 'Google AI', desc: 'Google\'s AI integration bringing intelligent assistance across search, productivity, and creative tools.', icon: '🌐' },
]

const FEATURES = [
  { title: 'Curated Feed', desc: 'A distilled stream of what matters — no noise, no noise.' },
  { title: 'Writer Tools', desc: 'Everything you need to craft, publish, and grow your newsletter.' },
  { title: 'Community', desc: 'Connect with readers and writers who value depth over volume.' },
  { title: 'Distribution', desc: 'Reach the right audience through intelligent recommendations.' },
]

function LogoIcon({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="w-7 h-7 rounded-full border-2 border-foreground/60" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-3 h-3 rounded-full border border-foreground/60" />
      </div>
    </div>
  )
}

function HlsVideo({ src, className, ...props }: { src: string; className?: string; [key: string]: unknown }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (src.endsWith('.m3u8') && Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(src)
      hls.attachMedia(video)
      return () => { hls.destroy() }
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
    }
  }, [src])

  return <video ref={videoRef} className={className} {...props} />
}

function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 50%'],
  })

  const words = text.split(' ')
  const totalWords = words.length

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / totalWords
        const end = (i + 1) / totalWords
        const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1])
        return (
          <motion.span key={i} style={{ opacity }} className="inline-block">
            {word}{' '}
          </motion.span>
        )
      })}
    </p>
  )
}

export default function Mindloop() {
  const [email, setEmail] = useState('')

  return (
    <div className="mindloop min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Back to Home */}
      <Link
        to="/"
        className="fixed top-4 left-8 z-[60] flex items-center gap-2 text-muted-foreground hover:text-foreground text-xs tracking-wide transition-colors duration-200"
      >
        All Designs
      </Link>

      {/* 1. Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 md:px-28 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <LogoIcon />
          <span className="font-bold text-foreground">Mindloop</span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm">
          {NAV_LINKS.map((link, i) => (
            <span key={link} className="flex items-center gap-2">
              {i > 0 && <span className="text-muted-foreground">•</span>}
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{link}</a>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {[Globe, Mail, X].map((Icon, i) => (
            <a key={i} href="#" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Icon size={16} />
            </a>
          ))}
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" src={VIDEO_URL} />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-[1]" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28 md:pt-32 h-full">
          <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-8">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted" />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">7,000+ people already subscribed</span>
          </motion.div>
          <motion.h1 {...fadeUp(0.1)} className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] max-w-5xl">
            Get <span className="font-serif italic font-normal">Inspired</span> with Us
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="text-lg max-w-2xl mt-8" style={{ color: 'hsl(var(--hero-subtitle))' }}>
            Join our feed for meaningful updates, news around technology and a shared journey toward depth and direction.
          </motion.p>
          <motion.form {...fadeUp(0.3)} onSubmit={e => e.preventDefault()} className="liquid-glass rounded-full p-2 max-w-lg w-full mt-10 flex items-center gap-2">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent text-foreground text-sm px-4 py-2 outline-none placeholder:text-muted-foreground"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-foreground text-background rounded-full px-8 py-3 text-sm font-medium"
            >
              SUBSCRIBE
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* 3. "Search has changed" Section */}
      <section className="relative z-10 pt-52 md:pt-64 pb-6 md:pb-9 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 {...fadeUp(0)} className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] text-center max-w-5xl mx-auto">
            Search has <span className="font-serif italic font-normal">changed.</span> Have you?
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg max-w-2xl mx-auto text-center mt-8 mb-24">
            The way people discover information has fundamentally shifted. AI-powered tools are reshaping how we search, learn, and make decisions.
          </motion.p>
          <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20">
            {PLATFORMS.map((platform, i) => (
              <motion.div key={platform.name} {...fadeUp(i * 0.1)} className="flex flex-col items-center text-center">
                <div className="w-[200px] h-[200px] rounded-2xl bg-card flex items-center justify-center text-6xl mb-6">
                  {platform.icon}
                </div>
                <h3 className="font-semibold text-base mb-2">{platform.name}</h3>
                <p className="text-muted-foreground text-sm">{platform.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.p {...fadeUp(0.3)} className="text-muted-foreground text-sm text-center">
            If you don't answer the questions, someone else will.
          </motion.p>
        </div>
      </section>

      {/* 4. Mission Section */}
      <section className="relative pt-0 pb-32 md:pb-44 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp(0)} className="flex justify-center mb-16">
            <video autoPlay loop muted playsInline className="w-[800px] max-w-full aspect-square object-cover rounded-2xl" src={MISSION_VIDEO} />
          </motion.div>
          <ScrollWords
            text="We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having."
            className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-tight mb-10"
          />
          <ScrollWords
            text="A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved."
            className="text-xl md:text-2xl lg:text-3xl font-medium leading-tight"
          />
        </div>
      </section>

      {/* 5. Solution Section */}
      <section className="relative py-32 md:py-44 border-t border-border/30 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.span {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-muted-foreground">
            SOLUTION
          </motion.span>
          <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-6xl font-medium tracking-[-1px] mt-4 mb-12">
            The platform for <span className="font-serif italic font-normal">meaningful</span> content
          </motion.h2>
          <motion.div {...fadeUp(0.2)} className="mb-20">
            <video autoPlay loop muted playsInline className="w-full aspect-[3/1] object-cover rounded-2xl" src={SOLUTION_VIDEO} />
          </motion.div>
          <div className="grid md:grid-cols-4 gap-8">
            {FEATURES.map((feature, i) => (
              <motion.div key={feature.title} {...fadeUp(i * 0.1)}>
                <h3 className="font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="relative py-32 md:py-44 border-t border-border/30 overflow-hidden">
        <HlsVideo
          src={HLS_URL}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-background/45 z-[1]" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <LogoIcon className="mb-8 [&>div:first-child]:w-10 [&>div:first-child]:h-10 [&>div:last-child>div]:w-5 [&>div:last-child>div]:h-5" />
          <motion.h2 {...fadeUp(0)} className="text-5xl md:text-7xl font-medium tracking-[-2px] mb-6">
            Start Your <span className="font-serif italic font-normal">Journey</span>
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg max-w-xl mb-10">
            Join a community of curious minds. Subscribe to our newsletter or start sharing your own voice.
          </motion.p>
          <motion.div {...fadeUp(0.2)} className="flex flex-wrap gap-4 justify-center">
            <a href="#" className="bg-foreground text-background rounded-lg px-8 py-3.5 text-sm font-medium hover:opacity-90 transition-opacity">
              Subscribe Now
            </a>
            <a href="#" className="liquid-glass rounded-lg px-8 py-3.5 text-sm font-medium text-foreground hover:bg-foreground/10 transition-colors">
              Start Writing
            </a>
          </motion.div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="py-12 px-8 md:px-28 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-muted-foreground text-sm">&copy; 2026 Mindloop. All rights reserved.</span>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Contact'].map(link => (
            <a key={link} href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link}</a>
          ))}
        </div>
      </footer>
    </div>
  )
}
