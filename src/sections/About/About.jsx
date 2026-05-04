

import React from 'react'
import './About.css'

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-image">
                    <img src="/hero-yordi-blinds.png" alt="Modern blinds installation in Miami" />
                </div>

                <div className="about-content">
                    <p className="about-eyebrow">About Us</p>
                    <h2>Local Window Treatment Experts in Miami</h2>
                    <p>
                        Yordi Blinds USA Corp is a local business serving Miami, Hialeah, and surrounding areas with custom blinds, shades, and professional installation.
                    </p>
                    <p>
                        We help homeowners and businesses choose the right window treatments for their space. From the first consultation to the final installation, our goal is to make the process simple, clean, and professional.
                    </p>

                    <div className="about-highlights">
                        <div>
                            <strong>Free</strong>
                            <span>In-home consultation</span>
                        </div>
                        <div>
                            <strong>Custom</strong>
                            <span>Made for your space</span>
                        </div>
                        <div>
                            <strong>Local</strong>
                            <span>Miami-based service</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About