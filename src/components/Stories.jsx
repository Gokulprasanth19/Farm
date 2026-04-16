import React from "react";
import "../styles/Stories.scss";
const Stories = () => {
  const testimonials = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
      badge: "Farmer",
      quote:
        "Before AgroLink, I had to sell my tomatoes at ₹4/kg...",
      name: "Ravi Kumar",
      role: "Paddy & Vegetable Farmer",
      location: "Nellore, Andhra Pradesh",
      income: "₹12.4 L/yr increase",
      memberSince: "Member since 2019",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
      badge: "Fisheries",
      quote:
        "Our women's cooperative now supplies directly...",
      name: "Meena Devi",
      role: "Fish Cooperative Leader",
      location: "Puri, Odisha",
      income: "38 women empowered",
      memberSince: "Member since 2020",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
      badge: "Farmer",
      quote:
        "The digital platform helped me know market price...",
      name: "Suresh Patil",
      role: "Soybean Farmer",
      location: "Maharashtra",
      income: "₹1.8 L/yr increase",
      memberSince: "Member since 2018",
    },
  ];

  return (
    <section className="stories" id="stories">
      <div className="container">
        <div className="header">
          <span>SUCCESS STORIES</span>
          <h2>Voices from the Field</h2>
          <p>Real transformation stories from farmers & fishers.</p>
        </div>

        <div className="grid">
          {testimonials.map((item) => (
            <div className="card" key={item.id}>
              
              {/* IMAGE */}
              <div className="image-box">
                <img src={item.image} alt={item.name} />
                <span className="badge">{item.badge}</span>
              </div>

              {/* CONTENT */}
           <div className="content">
  <p className="quote">“{item.quote}”</p>

  <div className="user">
    <h4>{item.name}</h4>
    <p className="role">{item.role}</p>
    <p className="location">📍 {item.location}</p>
  </div>

  <div className="meta">
    <span className="income">{item.income}</span>
    <span className="member">{item.memberSince}</span>
  </div>
</div>

            </div>
          ))}
        </div>

   <div className="stories-cta">
  <button className="share-story-btn">Share Your Story</button>
</div>
      </div>
    </section>
  );
};

export default Stories;