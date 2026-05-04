import React, { useState } from 'react'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()
  const [showPolicies, setShowPolicies] = useState(false)

  return (
    <footer className="footer">
      <div className="footer__trust-bar container">
        <div className="footer__trust-item">
          <span>▤</span>
          <div>
            <strong>Free In-Home Consultation</strong>
            <p>Expert advice for your space at no cost.</p>
          </div>
        </div>

        <div className="footer__trust-item">
          <span>◎</span>
          <div>
            <strong>Expert Measuring & Installation</strong>
            <p>Precise measurements and professional installation.</p>
          </div>
        </div>

        <div className="footer__trust-item">
          <span>◇</span>
          <div>
            <strong>Custom Solutions</strong>
            <p>Tailored window treatments for every style and budget.</p>
          </div>
        </div>

        <div className="footer__trust-item">
          <span>★</span>
          <div>
            <strong>Satisfaction Guaranteed</strong>
            <p>Quality work and real customer support.</p>
          </div>
        </div>
      </div>

      <div className="footer__inner container">
        <div className="footer__brand-card">
          <span className="footer__logo">Yordi Blinds</span>
          <p className="footer__subtitle">Custom Window Treatments</p>
          <p>
            We provide custom blinds and shades that combine style, quality, and functionality. From consultation to installation, we make it easy to transform your space.
          </p>

          <div className="footer__social">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <i className="fa-brands fa-tiktok"></i>
            </a>
            <a href="https://wa.me/17868139812" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
            <a href="mailto:yordiblinds@gmail.com" aria-label="Email">
              <i className="fa-solid fa-envelope"></i>
            </a>
          </div>
        </div>

        <div className="footer__column">
          <h4>We’ll Make It Easy!</h4>
          <div className="footer__hours">
            <strong>Sales:</strong>
            <p>Mon - Fri 8am to 6pm</p>
            <p>Sat 9am to 3pm</p>
          </div>

          <div className="footer__hours">
            <strong>Service:</strong>
            <p>Mon - Fri 8am to 6pm</p>
            <p>Sat 9am to 3pm</p>
          </div>
        </div>

        <div className="footer__column footer__contact-box">
          <h4>Get In Touch!</h4>
          <p className="footer__label">Direct Line:</p>
          <p><span>📞</span> (786) 813-9812</p>
          <p><span>✉️</span> yordiblinds@gmail.com</p>
          <p><span>📍</span> Miami, Hialeah & South Florida</p>

          <a
            href="https://api.whatsapp.com/send?phone=17868139812&text=Hi%2C%20I%20would%20like%20a%20free%20estimate%20for%20blinds."
            target="_blank"
            rel="noopener noreferrer"
            className="footer__whatsapp"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>

      <nav className="footer__link-row container" aria-label="Footer links">
        <a href="#hero">About Us</a>
        <a href="#services">Services</a>
        <a href="#gallery">Our Work</a>
        <a href="#reviews">Reviews</a>
        <a href="#contact">Contact Us</a>
        <a href="#contact">Free Estimate</a>
        <a href="#services">Installation</a>
        <a href="#contact">Measuring</a>
        <button type="button" className="footer__policies-btn" onClick={() => setShowPolicies(true)}>
          Policies
        </button>
        <a href="https://www.yelp.com/biz/yordy-blinds-usa-hialeah" target="_blank" rel="noopener noreferrer">Yelp</a>
      </nav>

      <div className="footer__bottom container">
        <p>© {year} Yordi Blinds USA Corp. All rights reserved.</p>
        <div>
          <span>Fast Response</span>
          <span>Quality Guaranteed</span>
          <span>Professional Installation</span>
        </div>
      </div>

      {showPolicies && (
        <div className="policies-overlay" onClick={() => setShowPolicies(false)}>
          <div className="policies-box" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="policies-close"
              onClick={() => setShowPolicies(false)}
              aria-label="Close policies"
            >
              ×
            </button>

            <p className="policies-eyebrow">Yordi Blinds USA Corp</p>
            <h3>Policies</h3>

            <div className="policies-list">
              <p><strong>Free Estimates:</strong> Free consultations are based on availability and service area.</p>
              <p><strong>Appointments:</strong> Appointment times may vary depending on traffic, project size, and schedule.</p>
              <p><strong>Custom Orders:</strong> Custom blinds and shades are made for the customer’s measurements and may be final sale once ordered.</p>
              <p><strong>Installation:</strong> Installation dates depend on product availability and project complexity.</p>
              <p><strong>Warranty:</strong> Product warranty depends on the manufacturer. Labor warranty may vary by service.</p>
              <p><strong>Payments:</strong> Deposits may be required before ordering custom materials.</p>
            </div>

            <button type="button" className="policies-action" onClick={() => setShowPolicies(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  )
}

export default Footer
