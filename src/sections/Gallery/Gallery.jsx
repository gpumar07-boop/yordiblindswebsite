import React from 'react'
import './Gallery.css'

function Gallery() {
  const projects = [
    {
      title: 'Living Room Blinds',
      category: 'Custom Blinds',
      image: '/gallery-living-room.jpg',
    },
    {
      title: 'Bedroom Shades',
      category: 'Blackout Shades',
      image: '/gallery-bedroom.jpg',
    },
    {
      title: 'Office Installation',
      category: 'Commercial Project',
      image: '/gallery-office.jpg',
    },
    {
      title: 'Zebra Blinds',
      category: 'Modern Shades',
      image: '/gallery-zebra.jpg',
    },
    {
      title: 'Modern Window Coverings',
      category: 'Window Treatments',
      image: '/gallery-modern.jpg',
    },
    {
      title: 'Custom Project',
      category: 'Full Installation',
      image: '/gallery-custom.jpg',
    },
  ]

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-heading">
          <p className="gallery-eyebrow">Recent Work</p>
          <h2>Project Gallery</h2>
          <p>
            A few examples of blinds, shades, and window treatment projects for homes and businesses.
          </p>
        </div>

        <div className="gallery-grid">
          {projects.map((project) => (
            <article className="gallery-card" key={project.title}>
              <div className="gallery-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="gallery-info">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
