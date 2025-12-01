import React from 'react'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import Tokenomic from './components/Tokenomic'
import RoadmapSection from './components/RoadmapSection'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <HeroSection/>
      <AboutSection/>
      <Tokenomic/>
      <RoadmapSection/>
      <Footer/>
    </div>
  )
}

export default App