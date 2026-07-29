import Navbar from './measured/Navbar'
import HeroSection from './measured/HeroSection'

export default function Measured() {
  return (
    <div className="measured relative h-screen w-full overflow-hidden bg-black">
      <Navbar />
      <HeroSection />
    </div>
  )
}
