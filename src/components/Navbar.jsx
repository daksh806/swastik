import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Home', 'About', 'Properties', 'Testimonials', 'Contact'];

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <div className="nav-logo" onClick={() => scrollTo('home')}>
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect x="2" y="2" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.9"/>
              <rect x="18" y="2" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.6"/>
              <rect x="2" y="18" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.6"/>
              <rect x="18" y="18" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.9"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-main">Swastik</span>
            <span className="logo-sub">Properties</span>
          </div>
        </div>

        <ul className="nav-links">
          {links.map(link => (
            <li key={link}>
              <button onClick={() => scrollTo(link)}>{link}</button>
            </li>
          ))}
        </ul>

        <a href="tel:08587976626" className="nav-cta btn-primary">
          <i className="fi fi-rr-phone-call"></i>
          Call Now
        </a>

        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map(link => (
          <button key={link} onClick={() => scrollTo(link)}>{link}</button>
        ))}
        <a href="tel:08587976626" className="btn-primary" style={{marginTop: '8px', justifyContent: 'center'}}>
          <i className="fi fi-rr-phone-call"></i> Call Now
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
