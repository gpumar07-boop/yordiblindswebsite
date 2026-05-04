import React from 'react'
import './Hero.css'

function Hero() {
  const heroWhatsAppLink = 'https://wa.me/17868139812?text=Hi%2C%20I%20would%20like%20a%20free%20estimate%20for%20blinds.'
  return (
    <section id="hero" className="hero">
      <nav className="hero-nav">
        <div className="hero-logo">
          <span className="logo-icon">Y</span>
          <div>
            <strong>YORDI BLINDS</strong>
            <small>USA CORP</small>
          </div>
        </div>

        <div className="hero-links">
          <a href="#hero">Home</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        <a href={heroWhatsAppLink} target="_blank" rel="noopener noreferrer" className="nav-btn">
          Free Estimate
        </a>
      </nav>

      <div className="hero-main">
        <div className="hero-text">
          <p className="eyebrow">Premium Window Solutions</p>
          <h1>Custom Blinds & Window Treatments in Miami</h1>
          <p className="hero-subtitle">
            We bring samples to your home and provide expert design and professional installation.
          </p>

          <div className="hero-buttons">
            <a href={heroWhatsAppLink} target="_blank" rel="noopener noreferrer" className="primary-btn">
              Get Free Estimate
            </a>
            <a href="tel:17868139812" className="secondary-btn">
              Call Now
            </a>
          </div>

          <div className="hero-features">
            <div>
              <span>⌂</span>
              <strong>Free In-Home Consultation</strong>
              <p>We come to you</p>
            </div>
            <div>
              <span>▧</span>
              <strong>Premium Materials</strong>
              <p>Top quality products</p>
            </div>
            <div>
              <span>⚒</span>
              <strong>Professional Installation</strong>
              <p>Done right, on time</p>
            </div>
          </div>
        </div>

        <div className="hero-image"></div>
      </div>
    </section>
  )
}

export default Hero
