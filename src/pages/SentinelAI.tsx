import Navbar from './sentinel/Navbar'
import HeroSection from './sentinel/HeroSection'

export default function SentinelAI() {
  return (
    <div className="bg-hero-bg min-h-screen" style={{ fontFamily: "'Sora', sans-serif" }}>
      <Navbar />
      <HeroSection />
    </div>
  )
}
