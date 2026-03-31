// src/pages/Home.jsx
import React from "react";
import Navbar from "../components/layout/Navbar.jsx";
import Hero from "../components/sections/Hero.jsx";
import WhySection from "../components/sections/WhySection.jsx";
import CapabilitiesSection from "../components/sections/CapabilitiesSection.jsx";
import Footer from "../components/layout/Footer.jsx";

const Home = () => {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero />
        <WhySection />
        <CapabilitiesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;