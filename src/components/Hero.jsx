import React from "react";
import "../styles/Hero.scss";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="overlay"></div>

      <div className="hero-content">
        <div className="badge">
          <span className="dot"></span>
          Empowering Farmers & Fishers Since 2008
        </div>

        <h1 className="hero-title">
          <span className="title-line">
            From Field & <span className="gradient">Sea</span>
          </span>
          <span className="title-line">
            to Your <span className="gradient">Future</span>
          </span>
        </h1>

        <p className="hero-copy">
          AgroLink connects farmers and fisheries directly to markets, ensuring
          fair prices and sustainable livelihoods.
        </p>

        <div className="buttons">
          <button className="primary">How It Works →</button>
          <button className="secondary">Our Mission</button>
        </div>

        <div className="stats">
          <div>
            <h3>12,000+</h3>
            <span>Farmers Registered</span>
          </div>
          <div>
            <h3>3,200+</h3>
            <span>Fisher Families</span>
          </div>
          <div>
            <h3>₹48 Cr+</h3>
            <span>Income Generated</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;