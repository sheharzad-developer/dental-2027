import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { initPageEffects } from '../lib/pageEffects'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    return initPageEffects()
  }, [pathname])

  useEffect(() => {
    const closeOnOutsideClick = (e) => {
      if (!toggleRef.current.contains(e.target) && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('click', closeOnOutsideClick)
    return () => document.removeEventListener('click', closeOnOutsideClick)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="nav-container">
          <div className="nav-logo">
            <Link to="/" aria-label="Behzad Dental Clinic Home">
              <img
                src="/static/images/logo.png"
                alt="Behzad Dental Clinic Logo"
                className="logo-img"
                height="150"
                loading="eager"
              />
            </Link>
          </div>

          <button
            ref={toggleRef}
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="hamburger" aria-hidden="true"></span>
            <span className="hamburger" aria-hidden="true"></span>
            <span className="hamburger" aria-hidden="true"></span>
          </button>

          <ul ref={menuRef} className={`nav-menu${menuOpen ? ' active' : ''}`} id="nav-menu" role="menubar">
            {NAV_ITEMS.map(({ to, label }) => (
              <li className="nav-item" role="none" key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  role="menuitem"
                  onClick={closeMenu}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item" role="none">
              <Link to="/appointment" className="nav-link appointment-btn" role="menuitem" onClick={closeMenu}>
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main id="main-content" role="main">
        <Outlet />
      </main>

      <footer className="footer" role="contentinfo">
        <div className="footer-container">
          <div className="footer-item">
            <div className="footer-icon" aria-hidden="true">
              📍
            </div>
            <div className="footer-text">
              <address>131-BWD, Fourth Floor، Commercial Broadway, DHA Phase 8, Lahore, 54000</address>
            </div>
          </div>
          <div className="footer-item">
            <div className="footer-icon" aria-hidden="true">
              📞
            </div>
            <div className="footer-text">
              <a href="tel:+923314864899" aria-label="Call us at +92 331 4864899">
                +92 331 4864899
              </a>
            </div>
          </div>
          <div className="footer-item">
            <div className="footer-icon" aria-hidden="true">
              🕒
            </div>
            <div className="footer-text">
              <span>Mon-Fri: 9:00 AM - 6:00 PM</span>
              <br />
              <span>Sat: 9:00 AM - 3:00 PM</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; 2025 Behzad Dental Clinic. All rights reserved. | <Link to="/privacy">Privacy Policy</Link> |{' '}
            <Link to="/terms">Terms of Service</Link>
          </p>
        </div>
      </footer>
    </>
  )
}
