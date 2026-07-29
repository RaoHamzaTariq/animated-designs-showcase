import Hero from './drift/Hero'
import AboutSection from './drift/AboutSection'
import FeaturesSection from './drift/FeaturesSection'

export default function Drift() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <Hero />
      <AboutSection />
      <FeaturesSection />
    </div>
  )
}
