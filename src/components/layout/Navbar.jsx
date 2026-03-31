// src/components/layout/Navbar.jsx
import React from "react";

const Navbar = () => {
  return (
    <header className="ne-nav">
      <div className="ne-container ne-nav-inner">
        <div className="ne-logo">Navigate Eye</div>
        <nav className="ne-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;