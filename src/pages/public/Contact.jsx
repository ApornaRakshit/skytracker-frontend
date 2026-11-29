
import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from 'lucide-react'

function Contact() {
  const [notice, setNotice] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    setNotice(
      'The form is ready, but messages are not being saved yet. Backend integration is our next step.'
    )
  }

  return (
    <section className="contact-page">

      <div className="contact-container">

        {/* Page Heading */}
        <div className="contact-heading">
          <span className="section-label">GET IN TOUCH</span>

          <h1>
            Let's Talk <span>Business.</span>
          </h1>

          <p>
            Have a project in mind or want to know more about
            our services? Send us a message. We would love
            to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          {/* Contact Information */}
          <div className="contact-info-card">

            <h2>Contact Information</h2>

            <p className="contact-info-description">
              Connect with our team for business inquiries,
              partnerships and general information.
            </p>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>

              <div>
                <h3>Email</h3>
                <p>Company email to be configured</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Phone size={21} />
              </div>

              <div>
                <h3>Phone</h3>
                <p>Company phone to be configured</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>

              <div>
                <h3>Office Address</h3>
                <p>Company address to be configured</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form-card">

            <h2>Send Us a Message</h2>

            <p className="form-description">
              Fill out the form below and get in touch with us.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">
                    Your Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-phone">
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <Send size={17} />
              </button>

              {notice && (
                <p className="contact-notice" role="status">
                  {notice}
                </p>
              )}

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact
