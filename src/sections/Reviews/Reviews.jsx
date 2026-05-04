import React from 'react'
import './Reviews.css'

function Reviews() {
  const reviews = [
    {
      name: 'Yelp Customer',
      text: 'Great service, clean work, and very professional installation.',
    },
    {
      name: 'Yelp Customer',
      text: 'The blinds came out beautiful and the process was easy from start to finish.',
    },
    {
      name: 'Yelp Customer',
      text: 'Good communication, fair price, and high-quality work. Highly recommended.',
    },
  ]

  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-container">
        <div className="reviews-heading">
          <p className="reviews-eyebrow">Customer Feedback</p>
          <h2>Reviews Supported by Yelp</h2>
          <p>
            See what customers are saying about Yordy Blinds USA on Yelp.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div className="review-card" key={review.text}>
              <p className="review-stars">★★★★★</p>
              <p className="review-text">“{review.text}”</p>
              <div className="review-footer">
                <strong>{review.name}</strong>
                <span>Yelp Review</span>
              </div>
            </div>
          ))}
        </div>

        <div className="reviews-cta">
          <a
            href="https://www.yelp.com/biz/yordy-blinds-usa-hialeah"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read More Reviews on Yelp
          </a>
        </div>
      </div>
    </section>
  )
}

export default Reviews