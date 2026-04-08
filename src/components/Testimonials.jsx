import React, { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    name: 'Rajesh Sharma',
    role: 'Homeowner, Rohini Sector 16',
    avatar: 'RS',
    rating: 5,
    text: "Swastik Properties made our home buying journey absolutely seamless. They found us the perfect 3BHK within our budget in just 2 weeks. The team is professional, honest, and truly cares about clients.",
    color: '#E8C97A',
  },
  {
    name: 'Priya Verma',
    role: 'Investor, Pitampura',
    avatar: 'PV',
    rating: 5,
    text: "I've dealt with many property dealers in Delhi but Swastik Properties stands out. Their market knowledge is exceptional and they helped me get the best price for my commercial plot. Highly recommended!",
    color: '#B5C9E8',
  },
  {
    name: 'Amit Malhotra',
    role: 'Business Owner, Sector 14',
    avatar: 'AM',
    rating: 5,
    text: "Was looking for a showroom in Rohini for months with no luck. Called Swastik Properties and within a week I had 5 excellent options. Closed the deal in 10 days. Outstanding service!",
    color: '#C8E8B5',
  },
  {
    name: 'Sunita Kapoor',
    role: 'First-time Buyer, Sector 11',
    avatar: 'SK',
    rating: 5,
    text: "As a first-time buyer I was nervous about the whole process. The Swastik team guided me through everything — from legal checks to registration. They made it stress-free and joyful.",
    color: '#E8B5C8',
  },
  {
    name: 'Vikram Singh',
    role: 'NRI Client, Rohini',
    avatar: 'VS',
    rating: 5,
    text: "Being an NRI, I was worried about buying property from abroad. Swastik Properties handled everything remotely with complete transparency. Trusted them 100% and they delivered perfectly.",
    color: '#C8C8E8',
  },
];

const Stars = ({ count = 5 }) => (
  <div className="stars">
    {Array.from({ length: count }).map((_, i) => (
      <i key={i} className="fi fi-sr-star"></i>
    ))}
  </div>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const intervalRef = useRef(null);

  const startAutoplay = () => {
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
  };

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, []);

  const goTo = (i) => {
    clearInterval(intervalRef.current);
    setActive(i);
    startAutoplay();
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('.t-anim').forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 100);
        });
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="testimonials" ref={ref}>
      <div className="testi-bg-deco"></div>
      <div className="container">
        <div className="testi-header">
          <div className="section-tag t-anim">
            <i className="fi fi-rr-comment-alt"></i>
            Client Testimonials
          </div>
          <h2 className="section-title t-anim">
            Stories That <em>Inspire</em> Us
          </h2>
          <p className="section-sub t-anim">
            Over 200 families have trusted us with their biggest decisions. Here's what they say.
          </p>
        </div>

        <div className="testi-main t-anim">
          {/* Main featured testimonial */}
          <div className="testi-feature" key={active}>
            <div className="testi-quote-icon">
              <i className="fi fi-sr-quote-right"></i>
            </div>
            <Stars count={t.rating} />
            <p className="testi-text">"{t.text}"</p>
            <div className="testi-author">
              <div className="testi-avatar" style={{ background: t.color }}>
                {t.avatar}
              </div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </div>

          {/* Side cards */}
          <div className="testi-side">
            {TESTIMONIALS.map((item, i) => (
              <div
                key={i}
                className={`testi-mini ${i === active ? 'active' : ''}`}
                onClick={() => goTo(i)}
              >
                <div className="testi-mini-avatar" style={{ background: item.color }}>
                  {item.avatar}
                </div>
                <div className="testi-mini-info">
                  <div className="testi-mini-name">{item.name}</div>
                  <div className="testi-mini-role">{item.role}</div>
                </div>
                <Stars count={5} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="testi-dots t-anim">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === active ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
