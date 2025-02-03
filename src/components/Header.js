import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./Header.css"; // Create CSS files for individual components if needed

const Header = () => {
  const location = useLocation();
  //const
  // Determine logo based on the current path
  const logoSrc =
    location.pathname === "/claims" || location.pathname === "/claims/details"
      ? "/great-eastern-logo-vector.png"
      : "/mys-logo.jpg";
  const logoHeight =
    location.pathname === "/claims" || location.pathname === "/claims/details"
      ? "100px"
      : "77px";
  const toggleLanguage = () => {
    const langButton = document.getElementById("language-toggle");
    langButton.textContent = langButton.textContent === "ENG" ? "BM" : "ENG";
  };

  const [activeLink, setActiveLink] = useState(location.pathname);
  const handleNavClick = (path) => {
    setActiveLink(path);
  };

  return (
    <header>
      <div className="header-top">
        <div className="navbar-brand">
          <img src={logoSrc} alt="Logo" style={{ height: `${logoHeight}` }} />
        </div>
        <div className="header-actions">
          <button id="language-toggle" onClick={toggleLanguage}>
            EN
          </button>
          <button id="login-btn">
            <span>Login</span>
          </button>
        </div>
      </div>
      <div className="header-bottom">
        <nav className="navbar">
          <a
            href="/"
            className={`btn ${activeLink === "/" ? "active" : ""}`}
            onClick={() => handleNavClick("/")}
          >
            {" "}
            🏠
          </a>
          <span className="nav-link btn">About</span>
          <span className="nav-link btn">Benefits</span>
          <span className="nav-link btn">Information</span>
          <span className="nav-link btn">FAQ</span>
          <span className="nav-link btn">Contact Us</span>
          <a
            href="/patient-info"
            className={`nav-link btn ${
              activeLink === "/patient-info" ? "active" : ""
            }`}
            onClick={() =>
              handleNavClick(
                "https://orange-smoke-0b8e89500.4.azurestaticapps.net/patient-info"
              )
            }
          >
            <span>Submit Info</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
