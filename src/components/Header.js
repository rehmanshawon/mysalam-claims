import React from "react";
import { useLocation } from "react-router-dom";
import "./Header.css"; // Create CSS files for individual components if needed

const Header = () => {
  const location = useLocation();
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
          <a href="#" className="home-button">
            🏠
          </a>
          <span className="nav-link">About</span>
          <span className="nav-link">Benefits</span>
          <span className="nav-link">Information</span>
          <span className="nav-link">FAQ</span>
          <span className="nav-link">Contact Us</span>
        </nav>
      </div>
    </header>
  );
};

export default Header;
