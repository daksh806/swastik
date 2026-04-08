import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';

const HOURS = [
  { day: 'Monday – Friday', time: '10:30 AM – 8:00 PM' },
  { day: 'Saturday & Sunday', time: '10:30 AM – 8:00 PM' },
];

const PROPERTY_TYPES = ['Flat/Apartment', 'Independent House', 'Plot/Land', 'Commercial Space', 'Villa/Farmhouse', 'Rental', 'Other'];

const Contact = () => {
  const ref = useRef(null);
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', propertyType: '', message: '', intent: 'buy',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('.c-anim').forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 80);
        });
      }
    }, { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.phone.trim() || !/^[0-9]{10}$/.test(formData.phone.replace(/\s/g,''))) e.phone = 'Enter a valid 10-digit phone number';
    if (!formData.message.trim()) e.message = 'Please tell us what you need';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <div className="contact-header">
          <div className="section-tag c-anim">
            <i className="fi fi-rr-envelope"></i>
            Get in Touch
          </div>
          <h2 className="section-title c-anim">Let's Find Your <em>Dream</em> Property</h2>
          <p className="section-sub c-anim">Fill in the form and our team will reach out within 2 hours during business hours.</p>
        </div>

        <div className="contact-grid">
          {/* Info panel */}
          <div className="contact-info c-anim">
            <div className="info-card">
              <div className="info-header">
                <div className="info-logo">
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <rect x="2" y="2" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.9"/>
                    <rect x="18" y="2" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.6"/>
                    <rect x="2" y="18" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.6"/>
                    <rect x="18" y="18" width="12" height="12" rx="2" fill="var(--gold)" opacity="0.9"/>
                  </svg>
                  <div>
                    <div className="info-biz">Swastik Properties</div>
                    <div className="info-tagline">You Dream It, We Find It</div>
                  </div>
                </div>
              </div>

              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon"><i className="fi fi-rr-marker"></i></div>
                  <div>
                    <div className="info-label">Our Location</div>
                    <div className="info-val">G-8/36, Near Shiv Shakti Mandir,<br />Pocket 8, Sector 16, Rohini,<br />New Delhi – 110089</div>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon"><i className="fi fi-rr-phone-call"></i></div>
                  <div>
                    <div className="info-label">Phone Number</div>
                    <a href="tel:08587976626" className="info-val info-link">085879 76626</a>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon"><i className="fi fi-rr-clock"></i></div>
                  <div>
                    <div className="info-label">Business Hours</div>
                    {HOURS.map(h => (
                      <div key={h.day} className="info-val" style={{marginTop: '4px'}}>
                        <span style={{color:'var(--charcoal)', fontWeight:500}}>{h.day}:</span>
                        <br />{h.time}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=G-8/36+Pocket+8+Sector+16+Rohini+New+Delhi+110089"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ marginTop: '8px', justifyContent: 'center', textDecoration: 'none' }}
              >
                <i className="fi fi-rr-map-marker"></i>
                View on Google Maps
              </a>
            </div>

            {/* Map placeholder */}
            <div className="map-embed">
              <iframe
                title="Swastik Properties Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.438666168979!2d77.1170264761935!3d28.73631707935887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d017612145caf%3A0xfbe27311c131059a!2sSWASTIK%20PROPERTIES!5e0!3m2!1sen!2sin!4v1775632969771!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: 'var(--radius)' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Form panel */}
          <div className="contact-form-wrap c-anim">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">
                  <i className="fi fi-sr-check-circle"></i>
                </div>
                <h3>Thank You, {formData.name}!</h3>
                <p>We've received your enquiry and will call you at <strong>{formData.phone}</strong> within 2 hours.</p>
                <button className="btn-primary" style={{marginTop:'16px'}} onClick={() => setSubmitted(false)}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h3 className="form-title">Send us an Enquiry</h3>

                {/* Intent toggle */}
                <div className="intent-toggle">
                  {['buy', 'rent', 'sell'].map(intent => (
                    <button
                      type="button"
                      key={intent}
                      className={`intent-btn ${formData.intent === intent ? 'active' : ''}`}
                      onClick={() => handleChange('intent', intent)}
                    >
                      {intent === 'buy' && <i className="fi fi-rr-home"></i>}
                      {intent === 'rent' && <i className="fi fi-rr-key"></i>}
                      {intent === 'sell' && <i className="fi fi-rr-badge-percent"></i>}
                      {intent.charAt(0).toUpperCase() + intent.slice(1)}
                    </button>
                  ))}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <div className="input-wrap">
                      <i className="fi fi-rr-user"></i>
                      <input
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={e => handleChange('name', e.target.value)}
                        className={errors.name ? 'error' : ''}
                      />
                    </div>
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <div className="input-wrap">
                      <i className="fi fi-rr-phone-call"></i>
                      <input
                        type="tel"
                        placeholder="10-digit mobile"
                        value={formData.phone}
                        onChange={e => handleChange('phone', e.target.value)}
                        className={errors.phone ? 'error' : ''}
                      />
                    </div>
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address</label>
                    <div className="input-wrap">
                      <i className="fi fi-rr-envelope"></i>
                      <input
                        type="email"
                        placeholder="optional"
                        value={formData.email}
                        onChange={e => handleChange('email', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Property Type</label>
                    <div className="input-wrap select-wrap">
                      <i className="fi fi-rr-building"></i>
                      <select value={formData.propertyType} onChange={e => handleChange('propertyType', e.target.value)}>
                        <option value="">Select category</option>
                        {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Your Requirements *</label>
                  <div className="input-wrap textarea-wrap">
                    <textarea
                      placeholder="Tell us about your budget, location preference, size, or any other requirements..."
                      rows={4}
                      value={formData.message}
                      onChange={e => handleChange('message', e.target.value)}
                      className={errors.message ? 'error' : ''}
                    />
                  </div>
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn-primary submit-btn" disabled={loading}>
                  {loading ? (
                    <><span className="spinner"></span> Sending...</>
                  ) : (
                    <><i className="fi fi-rr-paper-plane"></i> Send Enquiry</>
                  )}
                </button>

                <div className="form-note">
                  <i className="fi fi-rr-shield-check"></i>
                  Your information is 100% private and will never be shared.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
