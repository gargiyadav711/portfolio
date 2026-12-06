import React from "react";
import "./Hero.css";
function Hero() {
  return (
    <section className="hero" id="home">
      <nav className="hero-navbar">
        <div className="hero-logo">Gargi.</div>
        <div className="hero-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="hero-content">
        <div className="name-container">
          <h1 className="background-name">
            GARGI
          </h1>
          <h1 className="script-name">
            Yadav
          </h1>
        </div>
        <div className="hero-description">
          <p className="hero-role">
            DEVELOPER
            <span>•</span>
            CREATOR
            <span>•</span>
            DREAMER
          </p>
        </div>
      </div>
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>
      <div className="scroll-indicator">
        <span></span>
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

export default Hero;
