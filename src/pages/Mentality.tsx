import Navbar from './mentality/Navbar'
import Hero from './mentality/Hero'

export default function Mentality() {
  return (
    <div className="min-h-screen bg-bg-base selection:bg-brand-green selection:text-black">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}
