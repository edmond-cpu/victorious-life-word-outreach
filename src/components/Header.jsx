import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'
import { FaBars, FaTimes } from 'react-icons/fa'


export default function Header() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)


  return (
    <header className="header">
      <img src="/images/church-logo.jpg" alt="Victorious Life World Outreach logo" className="footer-logo" />


      <nav  onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false) }}>
        <ul className={`nav-links ${menuOpen ? 'show' : ''}`}>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/events">Events</NavLink></li>
          <li><NavLink to="/prayer-request">Prayer Request</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/im-new">I'm New</NavLink></li>
          <li><NavLink to="/giving">Giving</NavLink></li>
         

          {/* <li className="dropdown">
            <button className="dropdown-btn" onClick={() => setOpen(!open)}>
              More ▾
            </button>
            {open && (
              <ul className="dropdown-menu" onClick={() => setOpen(false)}>
                <li><NavLink to="/announcement">Announcement</NavLink></li>
                <li><NavLink to="/services">Services</NavLink></li>
                <li><NavLink to="/sermons">Sermons</NavLink></li>
                <li><NavLink to="/live">Live Stream</NavLink></li>
              </ul>
            )}
          </li> */}
        </ul>
      </nav>
             <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      <NavLink to="/giving" className="give-btn">Give</NavLink>
    </header>
    
  )
}