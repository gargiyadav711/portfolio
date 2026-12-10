import React from "react";
import Hero from "./components/hero";
import Intro from "./components/intro";
import AboutSection from "./components/AboutSection";
import PortfolioBanner from "./components/PortfolioBanner";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ExploringSection from "./components/ExploringSection";
import ContactSection from "./components/ContactSection";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <div className="App">
      <CustomCursor />
      <Hero />
      <Intro />
      <AboutSection />
      <SkillsSection />
      <PortfolioBanner />
      <ProjectsSection />
      <ExperienceSection />
      <ExploringSection />
      <ContactSection />
    </div>
  );
}

export default App;
