import { useRef } from "react";
import {
  AtSign,
  ChevronDown,
  Download,
  FolderOpen,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react";
import { resume, socials } from "../portfolio";
import avatar from "../assets/uvaiz.webp";

function tiltPortrait(event) {
  const portrait = event.currentTarget;
  const rect = portrait.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  portrait.style.setProperty("--turn", x * 34 + "deg");
  portrait.style.setProperty("--tilt", -y * 26 + "deg");
}

export default function LogoSection() {
  const glow = useRef(null);

  function moveGlow(event) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    glow.current.style.transform = `translate3d(${event.clientX - left}px, ${event.clientY - top}px, 0)`;
    glow.current.classList.add("active");
  }

  return (
    <section
      className="hero"
      aria-label="Introduction"
      onPointerMove={moveGlow}
      onPointerLeave={() => glow.current.classList.remove("active")}
    >
      <div className="hero-glow" ref={glow} aria-hidden="true" />
      <div className="intro">
        <div className="identity">
          <div className="portrait" onPointerMove={tiltPortrait}>
            <img src={avatar} width="150" height="150" alt="Mohammad Uvaiz waving hello" />
            <svg viewBox="0 0 40 44" aria-hidden="true">
              <path d="M6 19 11 4M16 24 32 12M21 34 36 33" />
            </svg>
          </div>
          <h1>
            Hey, I’m <span>Uvaiz.</span>
            <br />A <span>Full-stack Developer</span>
          </h1>
        </div>
        <p className="bio">
          I’m based in <strong>Jaipur, India</strong>, with 2+ years of experience building web
          apps. At <strong>AICAN</strong>, I build AI-powered software that helps manufacturers
          track orders, inventory, and production.
        </p>
        <div className="buttons">
          <a className="btn" href="#contact">
            <AtSign size={17} /> Contact me
          </a>
          <a className="btn" href="#projects">
            <FolderOpen size={17} /> View projects
          </a>
          <div className="intro-links">
            <a href={socials.GitHub} aria-label="GitHub">
              <Github size={21} />
            </a>
            <a href={socials.LinkedIn} aria-label="LinkedIn">
              <Linkedin size={21} />
            </a>
            <a href={socials.Instagram} aria-label="Instagram">
              <Instagram size={21} />
            </a>
            <a href={resume} download aria-label="Download résumé" title="Download résumé">
              <Download size={17} /> Résumé
            </a>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#skills" aria-label="Scroll to skills and terminal">
        <span aria-hidden="true" />
        <ChevronDown size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
