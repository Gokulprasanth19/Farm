import React, { useState } from "react";
import "../styles/Contact.scss";
import Plan from "../Img/agricultura tractor pulverización plantas en un campo_.jpg";
const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    state: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      role: "",
      state: "",
      message: "",
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <p className="contact-label">GET IN TOUCH</p>
          <h2>Join the AgroLink Network</h2>
          <p className="contact-subtitle">
            Whether you're a farmer, fisher, buyer, or supporter — we'd love to connect. Our team will reach out within 24 hours.
          </p>
        </div>

        <div className="contact-content">
          {/* Left Side - Contact Info */}
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📞</div>
              <div className="info-text">
                <p className="info-label">TOLL FREE HELPLINE</p>
                <p className="info-value">1800-103-7623</p>
                <p className="info-detail">Mon-Sat, 8am-8pm</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">✉️</div>
              <div className="info-text">
                <p className="info-label">EMAIL US</p>
                <p className="info-value">connect@agrolink.org</p>
                <p className="info-detail">We reply within 24 hours</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-text">
                <p className="info-label">HEAD OFFICE</p>
                <p className="info-value">New Delhi, India</p>
                <p className="info-detail">Field offices in 14 states</p>
              </div>
            </div>

            <div className="contact-image">
              <img
                src={Plan}
                alt="Agricultural field"
              />
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="role">I am a *</label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your role</option>
                    <option value="farmer">Farmer</option>
                    <option value="fisher">Fisher</option>
                    <option value="buyer">Buyer</option>
                    <option value="supporter">Supporter</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="state">State / Region</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  placeholder="e.g. Tamil Nadu, Kerala, Odisha..."
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your situation or how you'd like to connect..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                ✓ Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
