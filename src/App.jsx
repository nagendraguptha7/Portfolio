import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import EducationTimeline from "./components/EducationTimeline";
import Certifications from "./components/Certifications";
import ResumeButton from "./components/ResumeButton";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-white dark:bg-black text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <EducationTimeline />
      <Experience />
      <Certifications />
      <ResumeButton />
      <Footer />
    </div>
  );
}

export default App;
