import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const sections = ["Home", "Skills", "Projects", "Experience", "Contact"];

export default function Header({ light, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const nodes = sections.map((s) => document.getElementById(s.toLowerCase()));
    function onScroll() {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = nodes.findLastIndex((node) => node.getBoundingClientRect().top <= 140);
      // Two short sections may share the same scroll position at the bottom.
      const target = nodes.findIndex((node) => "#" + node.id === window.location.hash);
      const atTarget = target > 0 && nodes[target].getBoundingClientRect().top >= 90;
      setActive(end ? (atTarget ? sections[target] : "Contact") : sections[index]);
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="bar">
        <a
          href="#home"
          className="brand"
          aria-label="Mohammad Uvaiz — Home"
          onClick={() => setOpen(false)}
        >
          <img src="/icon.svg" alt="" width="36" height="36" />
          Uvaiz<span aria-hidden="true">.</span>
        </a>
        <div className="actions">
          <button
            className="theme"
            onClick={toggleTheme}
            aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
          >
            {light ? <Moon size={21} /> : <Sun size={22} />}
          </button>
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav className={open ? "open" : ""} aria-label="Main">
          {sections.map((s) => (
            <a
              key={s}
              href={"#" + s.toLowerCase()}
              aria-current={active === s ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
