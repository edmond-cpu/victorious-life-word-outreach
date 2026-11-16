import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <h3>Victorious Life World Outreach Inc.</h3>
          <p>"But thanks be to God, who gives us the victory through our Lord Jesus Christ." <b>1 Corinthians 15:57</b></p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/sermons">Sermons</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col footer-connect">
          <h4>Connect With Us</h4>
          <div className="footer-icons">
            <FaFacebook />
            <FaInstagram />
            <FaYoutube />
            <FaTiktok />
          </div>
          <Link to="/live" className="btn-red">Watch Live</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Victorious Life World Outreach Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}