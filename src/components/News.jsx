import React from "react";

const News = () => {
  const newsArticles = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Partnership",
      date: "March 12, 2024",
      title: "AgroLink Signs MoU with National Cooperative Exports Limited",
      description:
        "A landmark agreement opens export channels for 3,000 registered farmers to access international markets for spices, pulses, and processed marine...",
      categoryColor: "blue",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Impact Report",
      date: "February 5, 2024",
      title: "Annual Report 2023: ₹48 Crore in Producer Income Facilitated",
      description:
        "Our 2023 annual report documents record impact — with 12,000 active producers, 850 buyer partnerships, and the launch of our cold chain network in 6 new...",
      categoryColor: "gray",
    },
    {
      id: 3,
image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      category: "Program Launch",
      date: "January 10, 2024",
      title: "Digital AgroLink App Now Available in 8 Regional Languages",
      description:
        "Breaking language barriers, the updated mobile platform now supports Tamil, Telugu, Odia, Gujarati, and four more languages for seamless producer...",
      categoryColor: "orange",
    },
  ];

  return (
    <section className="news" id="news">
      <div className="news-container">
        <div className="news-header">
  <div className="header-left">
    <span className="news-label">LATEST UPDATES</span>
    <h2>News & Announcements</h2>
  </div>

  <a href="#news" className="view-all-link">
    View All News →
  </a>
</div>

        <div className="news-grid">
          {newsArticles.map((article) => (
            <article className="news-card" key={article.id}>
              <div className="news-image">
                <img src={article.image} alt={article.title} />
                <span className={`category-badge badge-${article.categoryColor}`}>
                  {article.category}
                </span>
              </div>

              <div className="news-content">
                <p className="news-date">📅 {article.date}</p>
                <h3>{article.title}</h3>
                <p className="news-description">{article.description}</p>
                <a href="#news" className="read-more-link">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
