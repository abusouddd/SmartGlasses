// src/components/sections/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section id="home" className="ne-hero">
      <div className="ne-container ne-hero-grid">
        <div className="ne-hero-text">
          <p className="ne-hero-subtitle">Assistive AI Smart Glasses</p>

          <h1 className="ne-hero-title">
            <span>Navigate Eye</span>
          </h1>

          <p className="ne-hero-description">
            Navigate Eye is an AI-powered pair of smart glasses designed for
            blind and visually impaired people. It understands crosswalks,
            traffic lights, indoor spaces, doors, and everyday obstacles, then
            turns that understanding into clear audio guidance so you can move
            more safely and independently.
          </p>

          <p className="ne-hero-description">
            Our goal is simple: give you a calm, trusted voice that keeps you
            informed about the world around you, without taking away your
            freedom.
          </p>

          <div className="ne-hero-actions">
            <button className="ne-btn ne-btn-primary">
              Coming Soon
            </button>
            <a href="#about" className="ne-btn ne-btn-secondary">
              Learn More
            </a>
          </div>
        </div>

        <div className="ne-hero-media">
          <div className="ne-placeholder ne-placeholder-large">
            <span>Smart Glasses Image Placeholder</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;