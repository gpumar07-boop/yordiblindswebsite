import React, { useState } from 'react'
import './Services.css'

function Services() {
  const [selected, setSelected] = useState(null)
  const [activeImage, setActiveImage] = useState(0)

  const services = [
    {
      title: 'Custom Blinds',
      description: 'Blinds measured and made to fit your windows, style, and space.',
      details: 'Custom blinds are tailored to your windows with multiple finishes and privacy levels.',
      images: ['/images/blinds1.jpg', '/images/blinds2.jpg'],
      materials: ['Faux wood', 'Wood', 'Aluminum', 'Vinyl'],
      benefits: ['Clean look', 'Light control', 'Easy maintenance']
    },
    {
      title: 'Zebra Shades',
      description: 'Modern shades that help control light and privacy with a clean look.',
      details: 'Layered fabric lets you switch between light and privacy easily.',
      images: ['/images/zebra1.jpg', '/images/zebra2.jpg'],
      materials: ['Sheer', 'Light filtering', 'Room darkening'],
      benefits: ['Modern style', 'Soft light', 'Flexible privacy']
    },
    {
      title: 'Roller Shades',
      description: 'Simple and elegant shades for homes, offices, and commercial spaces.',
      details: 'Minimal design with strong control over light and visibility.',
      images: ['/images/roller1.jpg', '/images/roller2.jpg'],
      materials: ['Solar', 'Blackout', 'Light filtering'],
      benefits: ['Minimal look', 'Easy use', 'Great for large windows']
    },
    {
      title: 'Blackout Shades',
      description: 'Perfect for bedrooms, media rooms, and places where you need more privacy.',
      details: 'Blocks strong light and improves privacy for resting spaces.',
      images: ['/images/blackout1.jpg'],
      materials: ['Blackout fabric', 'Thermal fabric'],
      benefits: ['Better sleep', 'Less glare', 'More privacy']
    },
    {
      title: 'Installation & Replacement',
      description: 'Professional installation and replacement for old or damaged blinds.',
      details: 'We remove old units and install new ones clean and properly.',
      images: ['/images/install1.jpg'],
      materials: ['Brackets', 'Mounting hardware'],
      benefits: ['Clean install', 'Better fit', 'Saves time']
    },
    {
      title: 'Free In-Home Consultation',
      description: 'We bring samples, take measurements, and help you choose the best option.',
      details: 'We visit your home, show samples, and recommend the best solution.',
      images: ['/images/consult1.jpg'],
      materials: ['Samples', 'Color options'],
      benefits: ['No pressure', 'Accurate measurements', 'Better decisions']
    },
  ]

  const WHATSAPP = 'https://api.whatsapp.com/send?phone=17868139812&text=Hi%2C%20I%20would%20like%20a%20free%20estimate%20for%20blinds.'

  const openService = (service) => {
    setSelected(service)
    setActiveImage(0)
  }

  const closeService = () => {
    setSelected(null)
    setActiveImage(0)
  }

  const goToPreviousImage = () => {
    if (!selected?.images?.length) return
    setActiveImage((current) =>
      current === 0 ? selected.images.length - 1 : current - 1
    )
  }

  const goToNextImage = () => {
    if (!selected?.images?.length) return
    setActiveImage((current) =>
      current === selected.images.length - 1 ? 0 : current + 1
    )
  }

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-heading">
          <p className="services-eyebrow">What We Offer</p>
          <h2>Our Services</h2>
          <p>
            We help homeowners and businesses choose the right blinds and shades, from the first visit to the final installation.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title} onClick={() => openService(s)}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <span className="service-learn-more">View details</span>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="service-modal-overlay" onClick={closeService}>
          <div className="service-modal" onClick={(e) => e.stopPropagation()}>
            <button className="service-modal-close" onClick={closeService}>×</button>

            <h2>{selected.title}</h2>
            <p>{selected.details}</p>
            {selected.images && selected.images.length > 0 && (
              <div className="service-slider">
                <div className="service-slider-main">
                  <img
                    src={selected.images[activeImage]}
                    alt={`${selected.title} example ${activeImage + 1}`}
                  />

                  {selected.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="service-slider-btn service-slider-btn--prev"
                        onClick={goToPreviousImage}
                        aria-label="Previous image"
                      >
                        ‹
                      </button>

                      <button
                        type="button"
                        className="service-slider-btn service-slider-btn--next"
                        onClick={goToNextImage}
                        aria-label="Next image"
                      >
                        ›
                      </button>
                    </>
                  )}

                  <span className="service-slider-count">
                    {activeImage + 1} / {selected.images.length}
                  </span>
                </div>

                {selected.images.length > 1 && (
                  <div className="service-slider-thumbs">
                    {selected.images.map((img, i) => (
                      <button
                        type="button"
                        key={img}
                        className={`service-slider-thumb ${i === activeImage ? 'is-active' : ''}`}
                        onClick={() => setActiveImage(i)}
                        aria-label={`View example ${i + 1}`}
                      >
                        <img src={img} alt={`${selected.title} thumbnail ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="service-modal-grid">
              <div>
                <h4>Materials</h4>
                <ul>
                  {selected.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4>Benefits</h4>
                <ul>
                  {selected.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="service-modal-actions">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="primary-btn">
                Get Free Estimate
              </a>
              <a href="#contact" onClick={closeService} className="secondary-btn">
                Go to Form
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Services
