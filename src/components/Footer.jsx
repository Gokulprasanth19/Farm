import React from "react";
import "../styles/Footer.scss";
const Footer = () => {
  const footerSections = [
    {
      title: "Programs",
      links: [
        "Farm-to-Market",
        "Fisheries Linkage",
        "Cold Chain",
        "Digital Platform",
        "Cooperative Development",
      ],
    },
    {
      title: "Get Involved",
      links: [
        "Register as Farmer",
        "Register as Fisher",
        "Become a Buyer",
        "Volunteer",
        "Donate",
      ],
    },
    {
      title: "Resources",
      links: [
        "Annual Reports",
        "Field Guides",
        "Market Prices",
        "Training Videos",
        "Press Kit",
      ],
    },
    {
      title: "Organization",
      links: ["About Us", "Our Team", "Governance", "Partners", "Careers"],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          {/* Left Section - Brand */}
          <div className="footer-brand">
            <div className="footer-brand">
  <h3 className="logo">AgroLink <span>NGO</span></h3>

  <p className="brand-description">
    Empowering 15,000+ farming and fishing families across India through
    direct market linkages and fair pricing.
  </p>

  <div className="social-links">
    <a href="/#">𝕏</a>
    <a href="/#">f</a>
    {/* <a href="#">📷</a> */}
    <a href="/#">in</a>
  </div>
</div>
            <div className="certifications">
              <p>Registered under Societies Act 1860</p>
              <p>12A & 80G Tax Exemption Certified</p>
              <p>FCRA Registered: 047230189</p>
            </div>
          </div>

          {/* Navigation Sections */}
          <div className="footer-links-grid">
            {footerSections.map((section, i) => (
              <div className="footer-section" key={i}>
                <h4>{section.title}</h4>
                <ul>
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="copyright">
            © 2026 AgroLink NGO. All rights reserved.
          </p>
          <div className="footer-policies">
            <a href="/#">Privacy Policy</a>
            <a href="/#">Terms of Use</a>
            <a href="/#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;