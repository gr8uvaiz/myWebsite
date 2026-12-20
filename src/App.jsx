import { useEffect, useState } from "react";
import Activity from "./components/Activity";
import Header from "./components/Header";
import LogoSection from "./components/LogoSection";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import WorkExperience from "./components/WorkExperience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("enter");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll(".project, .job, .calendar, #contact")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Keep the switch functional when storage is disabled. */
    }
  }

  return (
    <div id="home">
      <Header light={light} toggleTheme={toggleTheme} />
      <main>
        <LogoSection />
        <div className="wrap">
          <Skills toggleTheme={toggleTheme} />
          <Projects />
          <Activity />
          <WorkExperience />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
