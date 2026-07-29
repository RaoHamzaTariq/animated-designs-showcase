import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import './neural-kinetics.css'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4'

const ease = [0.16, 1, 0.3, 1] as const

function FourDotGrid() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <circle cx="3" cy="3" r="1.5" fill="white" />
      <circle cx="9" cy="3" r="1.5" fill="white" />
      <circle cx="3" cy="9" r="1.5" fill="white" />
      <circle cx="9" cy="9" r="1.5" fill="white" />
    </svg>
  )
}

function LogoIcon() {
  return (
    <svg className="nk-logo-icon" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="14"
        y="2"
        width="16"
        height="6"
        rx="3"
        fill="black"
        transform="rotate(-35 14 2)"
      />
      <rect
        x="2"
        y="14"
        width="16"
        height="6"
        rx="3"
        fill="black"
        transform="rotate(-35 2 14)"
      />
    </svg>
  )
}

export default function NeuralKinetics() {
  return (
    <div className="nk-page">
      {/* Navbar */}
      <motion.nav
        className="nk-nav"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="nk-nav-left">
          <div className="nk-logo">
            <LogoIcon />
            <span className="nk-brand">NeuralKinetics</span>
          </div>

          <button className="nk-menu-btn">
            <span className="nk-menu-btn-circle">
              <Plus size={12} strokeWidth={3} color="black" />
            </span>
            <span className="nk-menu-btn-text">Menu</span>
          </button>

          <div className="nk-tags">
            <span className="nk-tag">Advanced Bionics</span>
            <span className="nk-tag">Cognitive AI</span>
          </div>
        </div>

        <div className="nk-nav-right">
          <div className="nk-right-pill">
            <span className="nk-right-circle">
              <FourDotGrid />
            </span>
            <span className="nk-right-label">Adaptive Systems</span>
          </div>
        </div>
      </motion.nav>

      {/* Background Video */}
      <motion.div
        className="nk-video-wrap"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <video autoPlay muted playsInline loop src={VIDEO_URL} />
      </motion.div>

      {/* Footer Content */}
      <motion.footer
        className="nk-footer"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease }}
      >
        <div className="nk-footer-left">
          <motion.div
            className="nk-subtitle"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
          >
            <span className="nk-dot" />
            <span className="nk-subtitle-text">Best digital banking card 2026</span>
          </motion.div>

          <motion.h1
            className="nk-heading"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
          >
            One Card, Zero<br />
            Limits. Worldwide.
          </motion.h1>

          <motion.div
            className="nk-buttons"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease }}
          >
            <button className="nk-btn nk-btn-primary">See Features</button>
            <button className="nk-btn nk-btn-outline">How It Works</button>
          </motion.div>
        </div>

        <div className="nk-footer-right">
          {['Neuromorphic', 'AGI', 'Cybernetics'].map((tag) => (
            <span key={tag} className="nk-pill">{tag}</span>
          ))}
        </div>
      </motion.footer>
    </div>
  )
}
