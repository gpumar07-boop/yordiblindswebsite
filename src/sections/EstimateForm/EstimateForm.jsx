import React, { useState } from 'react'
import './EstimateForm.css'

const FORMSPREE_ENDPOINT = 'PASTE_FORMSPREE_ENDPOINT_HERE'
const WHATSAPP_PHONE = '17868139812'
const GMAIL_TO = 'gpumar07@gmail.com'

function EstimateForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    service: '',
    message: ''
  })

  const [status, setStatus] = useState('')
  const [isSending, setIsSending] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const buildMessage = () => {
    return `New Estimate Request

Send to Gmail: ${GMAIL_TO}

Name: ${form.name || 'N/A'}
Phone: ${form.phone || 'Not provided'}
City/Area: ${form.city || 'Not specified'}
Service Needed: ${form.service || 'Not specified'}

Project Details:
${form.message || 'No extra details provided.'}`
  }

  const handleSubmit = async () => {
    const text = buildMessage()
    const encoded = encodeURIComponent(text)
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encoded}`

    if (!form.name || !form.phone || !form.service) {
      setStatus('Please add your name, phone number, and service needed.')
      return
    }

    setIsSending(true)
    setStatus('Sending your request...')

    try {
      if (FORMSPREE_ENDPOINT !== 'PASTE_FORMSPREE_ENDPOINT_HERE') {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            _subject: 'New Free Estimate Request - Yordi Blinds',
            send_to: GMAIL_TO,
            name: form.name,
            phone: form.phone,
            city: form.city,
            service: form.service,
            message: form.message,
            fullMessage: text
          })
        })

        if (!response.ok) {
          throw new Error('Formspree failed')
        }

        setStatus('Request sent to Gmail. Opening WhatsApp...')
      } else {
        setStatus('Gmail is not connected yet. Opening WhatsApp for now...')
      }

      window.open(whatsappUrl, '_blank')
    } catch (error) {
      setStatus('Gmail could not be reached, but WhatsApp will still open.')
      window.open(whatsappUrl, '_blank')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="estimate-section">
      <div className="estimate-container">
        <div className="estimate-heading">
          <p className="estimate-eyebrow">Free Consultation</p>
          <h2>Get a Free Estimate</h2>
          <p>
            Tell us about your project and we will contact you to schedule your free in-home consultation.
          </p>
        </div>

        <div className="estimate-content">
          <div className="estimate-form">
            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="city"
                placeholder="City or Area"
                value={form.city}
                onChange={handleChange}
              />

              <select name="service" value={form.service} onChange={handleChange}>
                <option value="">Service Needed</option>
                <option value="Custom Blinds">Custom Blinds</option>
                <option value="Zebra Shades">Zebra Shades</option>
                <option value="Roller Shades">Roller Shades</option>
                <option value="Blackout Shades">Blackout Shades</option>
                <option value="Installation">Installation</option>
                <option value="Repair / Fix Existing Blinds">Repair / Fix Existing Blinds</option>
                <option value="Replacement">Replacement</option>
                <option value="Not Sure / Need Help Choosing">Not Sure / Need Help Choosing</option>
              </select>
            </div>

            <textarea
              name="message"
              placeholder="Tell us about your project (windows, measurements, style, etc.)"
              value={form.message}
              onChange={handleChange}
            ></textarea>

            {status && <p className="form-status">{status}</p>}

            <button type="button" className="primary-btn" onClick={handleSubmit} disabled={isSending}>
              {isSending ? 'Sending...' : 'Request Estimate'}
            </button>
          </div>

          <div className="estimate-side">
            <h3>Fast & Professional Service</h3>
            <p>
              We bring samples to your home, help you choose the best option, and handle the full installation.
            </p>

            <ul>
              <li>✔ Free in-home consultation</li>
              <li>✔ High-quality materials</li>
              <li>✔ Professional installation</li>
              <li>✔ Quick response time</li>
            </ul>

            <a
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=Hi%2C%20I%20would%20like%20a%20free%20estimate%20for%20blinds.`}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EstimateForm
