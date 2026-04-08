import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="2" y="2" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.9"/>
                <rect x="18" y="2" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.6"/>
                <rect x="2" y="18" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.6"/>
                <rect x="18" y="18" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.9"/>
              </svg>
              <div>
                <div className="f-logo-main">Swastik Properties</div>
                <div className="f-logo-sub">You Dream It, We Find It</div>
              </div>
            </div>
            <p className="footer-desc">
              Rohini's most trusted real estate partner since 2012. We bring your dream home to life with expertise, transparency, and care.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="WhatsApp" className="social-btn">
                <i className="fi fi-brands-whatsapp"></i>
              </a>
              <a href="#" aria-label="Facebook" className="social-btn">
                <i className="fi fi-brands-facebook"></i>
              </a>
              <a href="#" aria-label="Instagram" className="social-btn">
                <i className="fi fi-brands-instagram"></i>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul>
              {['home', 'about', 'properties', 'testimonials', 'contact'].map(l => (
                <li key={l}>
                  <button onClick={() => scrollTo(l)}>
                    <i className="fi fi-rr-angle-right"></i>
                    {l.charAt(0).toUpperCase() + l.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Property Types</h4>
            <ul>
              {['Flats & Apartments', 'Independent Houses', 'Plots & Land', 'Commercial Spaces', 'Villas & Farmhouses', 'Rental Properties'].map(t => (
                <li key={t}>
                  <button onClick={() => document.getElementById('properties')?.scrollIntoView({behavior:'smooth'})}>
                    <i className="fi fi-rr-angle-right"></i>
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Contact Info</h4>
            <div className="footer-contact-items">
              <div className="footer-contact-item">
                <i className="fi fi-rr-marker"></i>
                <span>G-8/36, Near Shiv Shakti Mandir, Pocket 8, Sector 16, Rohini, New Delhi – 110089</span>
              </div>
              <div className="footer-contact-item">
                <i className="fi fi-rr-phone-call"></i>
                <a href="tel:08587976626">085879 76626</a>
              </div>
              <div className="footer-contact-item">
                <i className="fi fi-rr-clock"></i>
                <span>Mon–Sun: 10:30 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Swastik Properties. All rights reserved.</p>
          <p className="footer-credit">Made with <span className="heart">♥</span> for Delhi NCR</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
