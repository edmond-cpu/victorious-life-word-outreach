import { Link } from 'react-router-dom'
import { FaChurch, FaMapMarkerAlt, FaPlay } from 'react-icons/fa'
import './Home.css'
import { Announcements } from '../data/Announcements'
import { FaCalendarAlt, FaBookOpen, FaPrayingHands, FaHandHoldingHeart, FaPhoneAlt } from 'react-icons/fa'



export default function Home() {  
  const latest = Announcements[0]
  return (
      <>
    <section className="hero">
      <div className="hero-content">
        <p className="hero-welcome">WELCOME TO</p>
        <h1>Victorious Life Word Outreach Inc.</h1>
        <p className="hero-tagline">Building victorious lives through the Word of God.</p>

        <div className="hero-info">
          <div className="info-item">
            <FaChurch className="info-icon" />
            <div>
              <h4>Sunday Service</h4>
              <p>8:00am - 12:00pm</p>
            </div>
          </div>

          <div className="info-divider"></div>

          <div className="info-item">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <h4>Our Location</h4>
              <p>10, Lawal street, off Balogun bustop, Ikotun-Igando road, Ikotun, Lagos, Nigeria.</p>
            </div>
          </div>

          <a href="https://maps.google.com" className="btn-red">Get Directions</a>
        </div>

        <div className="hero-buttons">
          <Link to="/im-new" className="btn-outline"><FaPlay /> I'm New</Link>
        </div>
      </div>
    </section>

    <section className="announcement">
      <div className="section-head">
        <h2>Latest Announcement</h2>
        <Link to="/announcement">View All →</Link>
      </div>

      <div className="announcement-card" style={{display: 'flex' , alignItems: 'center', gap: '10px', background: '#f4f4f4'}}>
        <div className="date-block" style={{display: 'flex', flexDirection: 'column', textAlign: 'center', background: '#d31a1a', color: 'white', padding: '10px 5px', borderRadius: '4px'}}>
          <span>{latest.day}</span>
          <span>{latest.month}</span>
        </div>
        <div className="announcement-text" style={{flex: '1'}}>
          <h3>{latest.title}</h3>
          <p>{latest.description}</p>
        </div>
        <img style={{width: '300px', height: '160px', objectFit: 'cover', borderRadius: '8px'}} src={latest.Image} alt={latest.title} />
      </div>
    </section>

    <section className="quick-links">
  <h2>Quick Links</h2>

  <div className="quick-links-row">
    <Link to="/events" className="quick-link">
      <FaCalendarAlt />
      <span>Events</span>
    </Link>

    <Link to="/about" className="quick-link">
      <FaBookOpen />
      <span>About</span>
    </Link>

    <Link to="/prayer-request" className="quick-link">
      <FaPrayingHands />
      <span>Prayer Request</span>
    </Link>

    <Link to="/give" className="quick-link">
      <FaHandHoldingHeart />
      <span>Give</span>
    </Link>
    
    <Link to="/contact" className="quick-link">
      <FaPhoneAlt />
      <span>Contact</span>
    </Link>

  </div>
</section>
    
  </>
  )
}