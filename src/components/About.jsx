import React from "react";
// import "../styles/About.scss";
import Farm from "../Img/man.jpg";
import Tractor from "../Img/tractor.jpg";
const WhoWeAre = () => {
  const features = [
    "Fair & transparent pricing for producers",
    "Direct buyer-seller connections",
    "Cold chain & logistics support",
    "Digital literacy training for farmers",
    "Women-led cooperative development",
    "Sustainable fishing practice advocacy",
  ];

  return (
    <section className="who-we-are" id="about">
      <div className="who-we-are-container">
        <div className="who-we-are-left">
          <div className="stat-badge">
            <div className="stat-number">15+</div>
            <div className="stat-label">Years of Impact</div>
          </div>
          <div className="image-stack">
            <img
              src={Tractor}
              alt="Agriculture"
              className="main-image"
            />
            <img
            src={Farm}
            alt="Farmer"
              className="secondary-image"
            />
          </div>
        </div>

        <div className="who-we-are-right">
          <div className="section-label">WHO WE ARE</div>
          <h2>Building Bridges Between Producers & Markets</h2>

          <p className="description">
            AgroLink is a registered NGO dedicated to transforming the
            agricultural and fisheries ecosystem through direct market linkages.
            We work in 14 states across India, partnering with smallholder
            farmers and coastal fishing communities to ensure they receive fair
            value for their hard work.
          </p>

          <p className="description">
            By eliminating exploitative intermediary chains, we help producers
            earn up to 40% more income while providing consumers with fresh,
            traceable produce at fair prices. Our model is built on
            transparency, technology, and trust.
          </p>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-item" key={index}>
                <svg
                  className="checkmark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9 12l2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="button-group">
            <button className="btn btn-primary">Our Programs</button>
            <button className="btn btn-secondary">Success Stories</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
