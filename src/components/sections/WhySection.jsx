// src/components/sections/WhySection.jsx
import React from "react";

const reasons = [
  {
    title: "Built For Blind Individuals",
    description:
      "Every interaction is designed around audio, haptic feedback, and simple language instead of screens.",
  },
  {
    title: "Understands Real Environments",
    description:
      "From city crosswalks and traffic lights to indoor doors and cabinets, Navigate Eye is trained on real scenarios.",
  },
  {
    title: "Designed For Daily Comfort",
    description:
      "Lightweight smart glasses that you can wear for hours, at home or outside, without feeling like a heavy device.",
  },
];

const WhySection = () => {
  return (
    <section id="about" className="ne-section ne-why">
      <div className="ne-container">
        <div className="ne-section-header">
          <h2>Why Navigate Eye?</h2>
          <p>
            Navigate Eye is a graduation project focused on one clear mission:
            remove as much navigation stress as possible for blind and visually
            impaired people using assistive AI and wearable design.
          </p>
        </div>

        <div className="ne-feature-grid">
          {reasons.map((item) => (
            <div key={item.title} className="ne-card ne-feature-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div id="how-it-works" className="ne-anchor-block">
          <h3>How It Works</h3>
          <p>
            Navigate Eye uses a small camera in the glasses to observe the
            world in front of you. On-device or connected AI models detect
            important elements such as crosswalks, traffic lights, doors,
            stairs, people, and obstacles. This information is then converted
            into short, calm audio messages that describe what is near you,
            which direction it is in, and when it is safe to move.
          </p>
        </div>

        <div id="team" className="ne-anchor-block">
          <h3>Our Team</h3>
          <p>
            Navigate Eye is created by a group of students who care deeply
            about accessibility, artificial intelligence, and human-centered
            design. This project is our way of combining research, engineering,
            and empathy into something that can make everyday life easier for
            blind individuals.
          </p>
        </div>

        <div id="contact" className="ne-anchor-block">
          <h3>Stay In Touch</h3>
          <p>
            We are still building and testing Navigate Eye. If you are
            interested in trying it, collaborating, or simply following our
            progress, please reach out to our team. We would especially love to
            hear from blind users, organizations, and accessibility
            communities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhySection;