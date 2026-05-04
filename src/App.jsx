import React from 'react'

// Components
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'

// Sections
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Services from './sections/Services/Services'
import Gallery from './sections/Gallery/Gallery'
import Reviews from './sections/Reviews/Reviews'
import EstimateForm from './sections/EstimateForm/EstimateForm'
import CTA from './sections/CTA/CTA'

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Reviews />
        <EstimateForm />
        <CTA />
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  )
}

export default App
