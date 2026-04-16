import React from "react";

const Services = () => {
  const programs = [
    {
      icon: "🌾",
      title: "Farm-to-Market Program",
      description:
        "Direct connections between farmers and institutional buyers with price discovery and contract farming support.",
      tags: ["Crop Produce", "Fair Pricing", "Contract Farming"],
      tagColor: "teal",
    },
    {
      icon: "🐟",
      title: "Coastal Fisheries Linkage",
      description:
        "Empowering fisher cooperatives with real-time market access and direct sales channels.",
      tags: ["Marine Fisheries", "Inland Fisheries", "Aquaculture"],
      tagColor: "teal",
    },
    {
      icon: "📦",
      title: "Logistics & Cold Chain",
      description:
        "Cold storage, aggregation centers, and transport infrastructure to reduce losses.",
      tags: ["Cold Storage", "Aggregation", "Delivery"],
      tagColor: "orange",
    },
    {
      icon: "📱",
      title: "Digital Market Platform",
      description:
        "Mobile-first platform for listing produce, tracking orders, and receiving payments.",
      tags: ["Mobile App", "Pricing", "Payments"],
      tagColor: "teal",
    },
    {
      icon: "📚",
      title: "Capacity Building",
      description:
        "Training on sustainable farming, food safety, and business skills.",
      tags: ["Training", "Food Safety", "Practices"],
      tagColor: "pink",
    },
    {
      icon: "🤝",
      title: "Cooperative Development",
      description:
        "Strengthening FPOs and cooperatives for better bargaining power.",
      tags: ["FPOs", "Groups", "Women-Led"],
      tagColor: "orange",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="services-header">
          <span className="services-label">WHAT WE DO</span>
          <h2>Programs & Initiatives</h2>
          <p>
            Our integrated approach removes barriers and connects producers
            directly to fair markets.
          </p>
        </div>

        <div className="programs-grid">
          {programs.map((program, i) => (
            <div className="program-card" key={i}>
              <div className="icon">{program.icon}</div>

              <h3>{program.title}</h3>
              <p>{program.description}</p>

              <div className="tags">
                {program.tags.map((tag, j) => (
                  <span className={`tag ${program.tagColor}`} key={j}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;