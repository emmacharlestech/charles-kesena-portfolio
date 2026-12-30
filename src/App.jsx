import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useActiveSection, useReveal } from "./hooks/useReveal.js";
import { navLinks } from "./data/site.js";

const ids = navLinks.map((l) => l.id);

export default function App() {
  const [active, setActive] = useState("");
  useReveal();
  useActiveSection(ids, setActive);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header active={active} />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
