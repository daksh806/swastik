import React, { useState, useEffect, useRef } from 'react';
import './Properties.css';

const CATEGORIES = [
  {
    id: 'flat',
    icon: 'fi-rr-building',
    label: 'Flats & Apartments',
    count: '120+ listings',
    desc: 'Modern 1, 2, 3 BHK flats in prime sectors of Rohini and Delhi NCR.',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&q=80',
    tag: 'Most Popular',
    priceFrom: '₹35L',
  },
  {
    id: 'house',
    icon: 'fi-rr-house-blank',
    label: 'Independent Houses',
    count: '80+ listings',
    desc: 'Spacious independent houses and builder floors across Delhi for families.',
    img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=500&q=80',
    tag: 'High Demand',
    priceFrom: '₹75L',
  },
  {
    id: 'plot',
    icon: 'fi-rr-land-layer-location-market',
    label: 'Plots & Land',
    count: '50+ listings',
    desc: 'Residential and commercial plots in approved societies and sectors.',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80',
    tag: 'Best Investment',
    priceFrom: '₹20L',
  },
  {
    id: 'commercial',
    icon: 'fi-rr-briefcase',
    label: 'Commercial Spaces',
    count: '40+ listings',
    desc: 'Shops, showrooms, and office spaces at strategic commercial locations.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80',
    tag: 'Great ROI',
    priceFrom: '₹30L',
  },
  {
    id: 'villa',
    icon: 'fi-rr-home',
    label: 'Villas & Farmhouses',
    count: '25+ listings',
    desc: 'Luxury villas and farmhouses for premium lifestyle seekers.',
    img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&q=80',
    tag: 'Premium',
    priceFrom: '₹1.5Cr',
  },
  {
    id: 'rental',
    icon: 'fi-rr-key',
    label: 'Rental Properties',
    count: '90+ listings',
    desc: 'Verified rental flats, rooms, and commercial spaces at fair prices.',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
    tag: 'Quick Move-in',
    priceFrom: '₹8K/mo',
  },
];

const Properties = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('.prop-anim').forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 80);
        });
      }
    }, { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="properties" className="properties" ref={ref}>
      <div className="container">
        <div className="props-header">
          <div>
            <div className="section-tag prop-anim">
              <i className="fi fi-rr-apps"></i>
              Property Categories
            </div>
            <h2 className="section-title prop-anim">
              Find Your <em>Perfect</em> Space
            </h2>
            <p className="section-sub prop-anim">
              From cozy apartments to sprawling villas — we've got every kind of property to match your vision and budget.
            </p>
          </div>
        </div>

        <div className="props-grid">
          {CATEGORIES.map((cat, i) => (
            <div className="prop-card prop-anim" key={cat.id} style={{ '--delay': `${i * 0.06}s` }}>
              <div className="prop-img">
                <img src={cat.img} alt={cat.label} loading="lazy" />
                <div className="prop-tag">{cat.tag}</div>
              </div>
              <div className="prop-body">
                <div className="prop-icon">
                  <i className={`fi ${cat.icon}`}></i>
                </div>
                <div className="prop-info">
                  <h3 className="prop-title">{cat.label}</h3>
                  <div className="prop-count">{cat.count}</div>
                  <p className="prop-desc">{cat.desc}</p>
                  <div className="prop-footer">
                    <div className="prop-price">
                      <span className="price-from">Starting</span>
                      <span className="price-val">{cat.priceFrom}</span>
                    </div>
                    <button
                      className="prop-cta"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Enquire <i className="fi fi-rr-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="props-cta-banner prop-anim">
          <div className="banner-text">
            <h3>Can't find what you're looking for?</h3>
            <p>Tell us your requirements and we'll find the perfect match just for you.</p>
          </div>
          <a href="tel:08587976626" className="btn-primary" style={{textDecoration:'none', flexShrink:0}}>
            <i className="fi fi-rr-phone-call"></i>
            Call 085879 76626
          </a>
        </div>
      </div>
    </section>
  );
};

export default Properties;
