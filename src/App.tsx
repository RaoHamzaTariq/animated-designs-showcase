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
import Rivr from './pages/Rivr'
import Drift from './pages/Drift'
import PowerAI from './pages/PowerAI'
import Bloom from './pages/Bloom'
import DesignPro from './pages/DesignPro'
import Lumora from './pages/Lumora'
import DataTransform from './pages/DataTransform'
import TerraElix from './pages/TerraElix'
import Marketeam from './pages/Marketeam'
import Flowpath from './pages/Flowpath'
import ViktorHero from './pages/ViktorHero'
import SynapseX from './pages/SynapseX'
import Atelier from './pages/Atelier'
import OrganicVisions from './pages/OrganicVisions'
import Aurai from './pages/Aurai'
import Quietpress from './pages/Quietpress'
import Mentality from './pages/Mentality'
import Mainframe from './pages/Mainframe'
import Forma from './pages/Forma'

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
      <Route path="/rivr" element={<Rivr />} />
      <Route path="/drift" element={<Drift />} />
      <Route path="/power-ai" element={<PowerAI />} />
      <Route path="/bloom" element={<Bloom />} />
      <Route path="/designpro" element={<DesignPro />} />
      <Route path="/lumora" element={<Lumora />} />
      <Route path="/data-transform" element={<DataTransform />} />
      <Route path="/terra-elix" element={<TerraElix />} />
      <Route path="/marketeam" element={<Marketeam />} />
      <Route path="/flowpath" element={<Flowpath />} />
      <Route path="/viktor" element={<ViktorHero />} />
      <Route path="/synapse-x" element={<SynapseX />} />
      <Route path="/atelier" element={<Atelier />} />
      <Route path="/organic-visions" element={<OrganicVisions />} />
      <Route path="/aurai" element={<Aurai />} />
      <Route path="/quietpress" element={<Quietpress />} />
      <Route path="/mentality" element={<Mentality />} />
      <Route path="/mainframe" element={<Mainframe />} />
      <Route path="/forma" element={<Forma />} />
    </Routes>
  )
}

export default App
