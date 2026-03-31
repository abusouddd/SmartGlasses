// src/components/layout/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="ne-footer">
      <div className="ne-container ne-footer-inner">
        <div className="ne-footer-brand">Navigate Eye</div>
        <div className="ne-footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="ne-footer-copy">
          © {new Date().getFullYear()} Navigate Eye – Graduation Project.
        </p>
      </div>
    </footer>
  );
};

export default Footer;