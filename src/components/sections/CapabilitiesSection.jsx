// src/components/sections/CapabilitiesSection.jsx
import React from "react";

const outdoor = [
  {
    title: "Crosswalk Detection",
    description:
      "Navigate Eye detects marked crosswalks and lets you know when you are aligned and close to the crossing area.",
  },
  {
    title: "Traffic Light Awareness",
    description:
      "It recognizes red, yellow, and green traffic lights and gives simple spoken updates like “red light ahead” or “green – safe to cross, check traffic.”",
  },
  {
    title: "Street-Level Obstacles",
    description:
      "People, vehicles, steps, and other nearby obstacles are highlighted through short audio alerts so you can react in time.",
  },
];

const indoor = [
  {
    title: "Door State Detection",
    description:
      "Navigate Eye can tell you if a door ahead of you is open or closed and whether you are centered with the doorway.",
  },
  {
    title: "Cabinets and Openings",
    description:
      "Detects cabinets or open spaces so you know when something is left open or when there is space in front of you.",
  },
  {
    title: "Room Awareness",
    description:
      "Helps you understand where key elements are in the room, such as entrances, corridors, and main paths.",
  },
];

const CapabilitiesSection = () => {
  return (
    <section id="features" className="ne-section">
      <div className="ne-container">
        <div className="ne-section-header">
          <h2>Navigation, Indoors and Outdoors</h2>
          <p>
            Navigate Eye focuses on real situations that blind individuals face
            every day, not only simple object detection. It is built to support
            safe movement on the street and confident movement inside buildings.
          </p>
        </div>

        {/* Outdoor navigation */}
        <div className="ne-anchor-block">
          <h3>Outdoor Navigation</h3>
          <p style={{ marginBottom: "1.1rem" }}>
            Outside, Navigate Eye becomes your guide to streets, crossings,
            and moving objects.
          </p>
          <div className="ne-feature-grid">
            {outdoor.map((item) => (
              <div key={item.title} className="ne-card ne-feature-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Indoor navigation */}
        <div className="ne-anchor-block" style={{ marginTop: "2.4rem" }}>
          <h3>Indoor Navigation</h3>
          <p style={{ marginBottom: "1.1rem" }}>
            Indoors, Navigate Eye helps you understand doorways, furniture, and
            how spaces are arranged around you.
          </p>
          <div className="ne-feature-grid">
            {indoor.map((item) => (
              <div key={item.title} className="ne-card ne-feature-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;