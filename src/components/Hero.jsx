import React, { useEffect, useRef } from 'react';
import './Hero.css';

const STATS = [
  { value: '500+', label: 'Properties Sold' },
  { value: '12+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '200+', label: 'Happy Families' },
];

// Real estate images from Unsplash (free-to-use)
const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=80',
];

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.animate-on-enter').forEach((child, i) => {
            child.style.animationDelay = `${i * 0.12}s`;
            child.classList.add('entered');
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background decoration */}
      <div className="hero-bg">
        <div className="hero-circle hero-circle-1"></div>
        <div className="hero-circle hero-circle-2"></div>
        <div className="hero-grain"></div>
      </div>

      <div className="container hero-inner">
        {/* Left: Content */}
        <div className="hero-content">
          <div className="hero-badge animate-on-enter">
            <span className="badge-dot animate-pulse-ring"></span>
            Trusted in Rohini, New Delhi
          </div>

          <h1 className="hero-title animate-on-enter">
            You <em>Dream</em> It,<br />
            We <em>Find</em> It
          </h1>

          <p className="hero-desc animate-on-enter">
            Swastik Properties brings you the finest residential & commercial spaces across Delhi NCR. 
            Premium listings, personal guidance, zero hassle.
          </p>

          <div className="hero-actions animate-on-enter">
            <a href="#properties" className="btn-primary" onClick={e => { e.preventDefault(); document.getElementById('properties')?.scrollIntoView({behavior:'smooth'}); }}>
              <i className="fi fi-rr-search"></i>
              Explore Properties
            </a>
            <a href="#contact" className="btn-outline" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}); }}>
              <i className="fi fi-rr-envelope"></i>
              Get in Touch
            </a>
          </div>

          <div className="hero-stats animate-on-enter">
            {STATS.map((s) => (
              <div className="stat-item" key={s.label}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image Grid */}
        <div className="hero-visual animate-on-enter">
          <div className="img-grid">
            <div className="img-card img-card-main animate-float">
              <img src={HERO_IMAGES[0]} alt="Luxury home" loading="eager" />
              <div className="img-badge">
                <i className="fi fi-sr-house-blank"></i>
                <span>Premium Listings</span>
              </div>
            </div>
            <div className="img-card img-card-sm img-card-top">
              <img src={HERO_IMAGES[2]} alt="Modern apartment" loading="eager" />
            </div>
            <div className="img-card img-card-sm img-card-bot">
              <img src={HERO_IMAGES[3]} alt="Beautiful property" loading="eager" />
            </div>
          </div>

          {/* Floating card */}
          <div className="float-card">
            <div className="float-card-icon">
              <i className="fi fi-sr-key"></i>
            </div>
            <div>
              <div className="float-card-title">Move-in Ready</div>
              <div className="float-card-sub">Verified properties only</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-hint">
        <div className="scroll-mouse">
          <div className="scroll-dot"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
