import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa'
import PageBanner from '../components/PageBanner'
import './Contact.css'

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact Us" image="/images/giving-banner.jpg" />

      <section className="contact-section">
        <div className="contact-info">
          <h2>Connect with Us</h2>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <p>10, Lawal street, off Balogun bustop, Ikotun-Igando road, Ikotun, Lagos, Nigeria.</p>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <p>+234 58585806</p>
          </div>

          <div className="contact-item">
            <FaEnvelope />
            <p>victoriouslifeworldoutreach@gmail.com</p>
          </div>

          <div className="contact-item">
            <FaClock />
            <p>Sunday Service: 8am</p>
          </div>

          {/* email and service times go here, same shape */}
        </div>

        <form className="contact-form" action="https://formspree.io/f/xeagqkzd" method="POST">
          <h2>Send Us a Message</h2>

          <input type="text" name="name" placeholder="Your name" required />
          <input type="email" name="email" placeholder="Your email" required />
          <textarea name="message" placeholder="Your message" rows="5" required></textarea>

          <button type="submit" className="btn-red">Send Message</button>
        </form>
      </section>
    </>
  )
}