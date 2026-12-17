import React, { useState } from "react";
import Hero from "./components/hero";
import Intro from "./components/intro";
import AboutSection from "./components/AboutSection";
import PortfolioBanner from "./components/PortfolioBanner";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ExploringSection from "./components/ExploringSection";
import ContactSection from "./components/ContactSection";
import LoadingScreen from "./components/LoadingScreen";
import PageRoad from "./components/PageRoad";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="App">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <Hero />
      <Intro />
      <PageRoad />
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
