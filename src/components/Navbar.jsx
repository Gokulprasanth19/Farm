import React, { useEffect, useState } from "react";
import Logo from "../Img/logo.png";
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Stories", href: "#stories" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
  <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>

  <div className="nav-left">
    <div className="logo">
      <img src={Logo} alt="AgroLink Logo" />
      <h2>Agro<span>Link</span></h2>
    </div>
  </div>

  <div className="nav-right">
    <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
      ☰
    </div>

  <div className={`links ${menuOpen ? "active" : ""}`}>
  {navLinks.map((link) => (
    <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
      {link.label}
    </a>
  ))}
</div>

    <button className="btn-involved">Get Involved</button>
  </div>

</nav>
  );
};

export default Navbar;
