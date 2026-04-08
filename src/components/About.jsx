import React, { useEffect, useRef } from 'react';
import './About.css';

const FEATURES = [
  { icon: 'fi-rr-shield-check', title: 'Verified Listings', desc: 'Every property is personally inspected and legally vetted before listing.' },
  { icon: 'fi-rr-handshake', title: 'Expert Guidance', desc: 'Our experienced team walks you through every step of the buying journey.' },
  { icon: 'fi-rr-map-marker', title: 'Local Expertise', desc: 'Deep knowledge of Rohini and Delhi NCR markets for the best deals.' },
  { icon: 'fi-rr-clock', title: 'Always Available', desc: 'Open all 7 days from 10:30 AM to 8 PM for your convenience.' },
];

const About = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('.anim').forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 100);
        });
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container about-inner">
        <div className="about-visual anim">
          <div className="about-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80"
              alt="Swastik Properties team"
            />
            <div className="about-overlay-card">
              <div className="oc-icon"><i className="fi fi-sr-award"></i></div>
              <div>
                <div className="oc-title">Trusted Since 2012</div>
                <div className="oc-sub">Rohini's #1 Property Dealer</div>
              </div>
            </div>
          </div>
          <div className="about-img-secondary">
            <img
              src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&q=80"
              alt="Beautiful home interior"
            />
          </div>
        </div>

        <div className="about-content">
          <div className="section-tag anim">
            <i className="fi fi-rr-info"></i>
            About Us
          </div>
          <h2 className="section-title anim">
            Making <em>Dream Homes</em><br />
            a Reality Since 2012
          </h2>
          <p className="section-sub anim">
            Swastik Properties is Rohini's most trusted real estate partner. Located in the heart of Sector 16, 
            we've helped over 200 families and businesses find their perfect space with transparency, care, and expertise.
          </p>

          <div className="about-features anim">
            {FEATURES.map(f => (
              <div className="feature-item" key={f.title}>
                <div className="feature-icon">
                  <i className={`fi ${f.icon}`}></i>
                </div>
                <div className="feature-text">
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <a href="tel:08587976626" className="btn-primary anim" style={{marginTop: '8px', textDecoration:'none'}}>
            <i className="fi fi-rr-phone-call"></i>
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
