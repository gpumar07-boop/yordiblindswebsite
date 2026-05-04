import React from 'react'
import './CTA.css'

function CTA() {
  return (
    <section id="cta" className="cta-section">
      <div className="cta-container">
        <div className="cta-box">
          <p className="cta-eyebrow">Free Consultation</p>
          <h2>Ready to Upgrade Your Windows?</h2>
          <p className="cta-text">
            Get professional blinds and shades installed in your home or business. Fast, clean, and done right.
          </p>

          <div className="cta-buttons">
            <a
              href="https://api.whatsapp.com/send?phone=17868139812&text=Hi%2C%20I%20would%20like%20a%20free%20estimate%20for%20blinds."
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              Get Free Estimate
            </a>

            <a
              href="tel:17868139812"
              className="secondary-btn"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
