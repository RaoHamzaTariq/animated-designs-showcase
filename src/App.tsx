import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MarcusBennet from './pages/MarcusBennet'
import Nexova404 from './pages/Nexova404'
import Boomerang from './pages/Boomerang'
import Axon from './pages/Axon'
import Vex from './pages/Vex'
import Vault from './pages/Vault'
import Cinematic from './pages/Cinematic'
import Securify from './pages/Securify'
import Vortx from './pages/Vortx'
import Aethera from './pages/Aethera'
import Mindloop from './pages/Mindloop'
import SentinelAI from './pages/SentinelAI'
import Measured from './pages/Measured'
import NeuralKinetics from './pages/NeuralKinetics'
import Foldcraft from './pages/Foldcraft'
import TinyTrails from './pages/TinyTrails'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/marcus-bennet" element={<MarcusBennet />} />
      <Route path="/nexova-404" element={<Nexova404 />} />
      <Route path="/boomerang" element={<Boomerang />} />
      <Route path="/axon" element={<Axon />} />
      <Route path="/vex" element={<Vex />} />
      <Route path="/vault" element={<Vault />} />
      <Route path="/cinematic" element={<Cinematic />} />
      <Route path="/securify" element={<Securify />} />
      <Route path="/vortx" element={<Vortx />} />
      <Route path="/aethera" element={<Aethera />} />
      <Route path="/mindloop" element={<Mindloop />} />
      <Route path="/sentinel-ai" element={<SentinelAI />} />
      <Route path="/measured" element={<Measured />} />
      <Route path="/neural-kinetics" element={<NeuralKinetics />} />
      <Route path="/foldcraft" element={<Foldcraft />} />
      <Route path="/tiny-trails" element={<TinyTrails />} />
    </Routes>
  )
}

export default App
