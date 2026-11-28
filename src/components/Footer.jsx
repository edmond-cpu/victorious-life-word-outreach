import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <div className="footer-brand">
            <img src="/public/church-logo.jpg" alt="Victorious Life World Outreach logo" className="footer-logo" />
            <h3>Victorious Life Word Outreach Inc.</h3>
          </div>
          <p>
            "But thanks be to God, who gives us the victory through our Lord Jesus Christ."
            <strong> 1 Corinthians 15:57</strong>
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/giving">Giving</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col footer-connect">
          <h4>Connect With Us</h4>
          <div className="footer-icons">
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
            <a href="#" aria-label="TikTok"><FaTiktok /></a>
          </div>
          <Link to="/prayer-request" className="btn-red">Prayer Request</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Victorious Life World Outreach Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}