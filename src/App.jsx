import React from "react";
import Intro from "./components/intro";
import Hero from "./components/Hero";
import Education from "./components/education";

function App() {
  return (
    <div className="App">
      <Hero />
      <Intro />
      <Education />
    </div>
  );
}

export default App;