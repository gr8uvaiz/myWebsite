import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Expand,
  FolderOpen,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { projects, socials } from "../portfolio";
import { PocketCover } from "./PocketPilot";
import dashboard from "../assets/optiwise-dashboard.png";
import signIn from "../assets/optiwise-signin.png";
import "./projects.css";

const slides = [
  { src: dashboard, title: "Operations dashboard", width: 1919, height: 944 },
  { src: signIn, title: "Workspace sign-in", width: 1911, height: 938 },
];

// These viewports use the screenshots' original pixel coordinates. The gallery stays uncropped.
function ScreenDetail({ slide, bounds }) {
  return (
    <svg viewBox={bounds} aria-hidden="true">
      <image href={slide.src} width={slide.width} height={slide.height} />
    </svg>
  );
}

function OptiwiseScreen({ slide }) {
  return (
    <span className="opti-screen">
      <img
        src={slide.src}
        alt={slide.title}
        width={slide.width}
        height={slide.height}
        loading="lazy"
      />
      {slide.src === dashboard && (
        // Keep the portfolio's demo labels aligned at any scale without changing the source capture.
        <svg
          viewBox="0 0 1919 944"
          aria-hidden="true"
          fontFamily="Segoe UI, sans-serif"
          fill="white"
        >
          <rect x="307" y="80" width="480" height="41" fill="#0a0a0a" />
          <text x="311" y="111" fontSize="30" fontWeight="700">
            Good Afternoon, Uvaiz 👋
          </text>
          <rect x="68" y="885" width="160" height="46" fill="#1b1b1b" />
          <text x="73" y="903" fontSize="14" fontWeight="600">
            Mohammad Uvaiz
          </text>
          <text x="73" y="921" fontSize="12" fill="#b6b6b6">
            Super Admin
          </text>
          <rect x="1679" y="9" width="71" height="31" fill="#0a0a0a" />
          <rect x="1683" y="14" width="61" height="21" rx="8" fill="#241e0d" stroke="#443718" />
          <text x="1713" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffc438">
            DEMO
          </text>
          <circle cx="1784" cy="24" r="15" fill="#241a0f" />
          <text x="1784" y="29" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ff9e34">
            AC
          </text>
          <rect x="1805" y="5" width="82" height="41" fill="#0a0a0a" />
          <text x="1808" y="21" fontSize="13" fontWeight="700">
            AICAN
          </text>
          <text x="1808" y="36" fontSize="10" fill="#b6b6b6">
            Manufacturing
          </text>
        </svg>
      )}
    </span>
  );
}

function OptiwiseGallery({ index, step }) {
  const [zoomed, setZoomed] = useState(false);
  return (
    <div className="opti-gallery">
      <div
        key={index + String(zoomed)}
        className={zoomed ? "opti-viewport zoomed" : "opti-viewport"}
        tabIndex={zoomed ? 0 : undefined}
      >
        <OptiwiseScreen slide={slides[index]} />
      </div>
      <div className="slide">
        <button aria-label="Previous image" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <p aria-live="polite">
          {index + 1} / {slides.length} · {slides[index].title}
        </p>
        <button aria-label="Next image" onClick={() => step(1)}>
          <ChevronRight />
        </button>
        <button aria-label={zoomed ? "Fit image" : "Zoom in"} onClick={() => setZoomed(!zoomed)}>
          {zoomed ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
        </button>
      </div>
    </div>
  );
}

function OptiwisePreview() {
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const step = (offset) => setIndex((i) => (i + offset + slides.length) % slides.length);

  return (
    <>
      <button
        className="cover optiwise"
        aria-label="View Optiwise dashboard and sign-in gallery"
        aria-haspopup="dialog"
        onClick={() => {
          setIndex(0);
          setOpened(true);
          dialog.current.showModal();
        }}
      >
        <span className="opti-window signals">
          <span className="opti-brand">
            <ScreenDetail slide={slides[1]} bounds="424 221 181 39" />
          </span>
          <ScreenDetail slide={slides[0]} bounds="912 274 420 333" />
        </span>
        <span className="opti-window signin">
          <ScreenDetail slide={slides[1]} bounds="969 169 494 573" />
        </span>
        <span className="preview-label">
          <Expand size={15} />
          View gallery
        </span>
      </button>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-label="Optiwise gallery"
        onKeyDown={(e) => {
          if (e.target.classList.contains("zoomed")) return;
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClose={() => setOpened(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <div>
          <div className="dialog-title">
            <h3>Optiwise gallery</h3>
            <button aria-label="Close preview" onClick={() => dialog.current.close()}>
              <X size={21} />
            </button>
          </div>
          {opened && <OptiwiseGallery index={index} step={step} />}
        </div>
      </dialog>
    </>
  );
}

function Project({ project }) {
  return (
    <article className="project" id={project.id}>
      {project.id === "optiwise" ? (
        <OptiwisePreview />
      ) : (
        <div
          className="cover pocketpilot"
          role="img"
          aria-label="PocketPilot balance and transaction form illustration"
        >
          <PocketCover />
        </div>
      )}
      <div className="project-title">
        <h3>{project.name}</h3>
        <a href={project.link} target="_blank" rel="noreferrer">
          {project.linkText} <ArrowUpRight size={17} />
        </a>
      </div>
      <p>{project.description}</p>
      <ul>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <details className="case-study">
        <summary>
          <span>Read case study</span>
          <span>Close case study</span>
          <ChevronDown size={17} aria-hidden="true" />
        </summary>
        <div>
          <h4>{project.study.title}</h4>
          <dl>
            <dt>Challenge</dt>
            <dd>{project.study.challenge}</dd>
            <dt>My approach</dt>
            <dd>{project.study.approach}</dd>
            <dt>Result</dt>
            <dd>{project.study.outcome}</dd>
          </dl>
        </div>
      </details>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="project-title">
        <h2>
          <FolderOpen />
          Projects
        </h2>
        <a href={socials.GitHub + "?tab=repositories"} target="_blank" rel="noreferrer">
          More on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <Project key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
