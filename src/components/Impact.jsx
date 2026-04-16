import React from "react";
import "../styles/impactstats.scss"
const OurImpact = () => {
  const impactStats = [
    {
      icon: "👥",
      number: "12,000+",
      title: "Farmers Enrolled",
      description: "Smallholder farmers with direct market access",
    },
    {
      icon: "📈",
      number: "40%",
      title: "Income Increase",
      description: "Average rise in producer income after joining",
    },
    {
      icon: "📍",
      number: "14",
      title: "States Covered",
      description: "Across coastal and inland agricultural zones",
    },
    {
      icon: "✓",
      number: "850+",
      title: "Market Partners",
      description: "Retailers, hotels, and institutional buyers",
    },
  ];

  return (
    <section className="our-impact">
      <div className="impact-container">
        <div className="impact-header">
          <span className="section-label">OUR IMPACT</span>
          <h2>Numbers That Tell the Story</h2>
          <p>
            Every number represents a family whose livelihood improved through
            direct market access and fair trade.
          </p>
        </div>

        <div className="stats-grid">
          {impactStats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="icon">{stat.icon}</div>
              <h3 className="number">{stat.number}</h3>
              <h4 className="title">{stat.title}</h4>
              <p className="desc">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurImpact;