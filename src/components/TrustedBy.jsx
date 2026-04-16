import React from "react";
import "../styles/TrustedBy.scss";
const TrustedBy = () => {
  const organizations = [
    {
      initials: "M",
      name: "Ministry of Agriculture",
      type: "Government",
    },
    {
      initials: "N",
      name: "NABARD",
      type: "Finance",
    },
    {
      initials: "F",
      name: "FAO India",
      type: "UN Agency",
    },
    {
      initials: "N",
      name: "NFDB",
      type: "Government",
    },
    {
      initials: "T",
      name: "Tata Trusts",
      type: "Philanthropy",
    },
    {
      initials: "I",
      name: "ITC E-Choupal",
      type: "Corporate",
    },
    {
      initials: "S",
      name: "SFAC",
      type: "Government",
    },
    {
      initials: "F",
      name: "Ford Foundation",
      type: "Philanthropy",
    },
  ];

  return (
   <section className="trusted-by">
  <h3>TRUSTED BY LEADING INSTITUTIONS</h3>

  <div className="orgs-row">
    {organizations.map((org, i) => (
      <div className="org-item" key={i}>
        <div className="circle">{org.initials}</div>
        <span>{org.name}</span>
      </div>
    ))}
  </div>
</section>
  );
};

export default TrustedBy;