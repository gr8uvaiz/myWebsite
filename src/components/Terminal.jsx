import { useRef, useState } from "react";
import { Check, Copy, Terminal as PromptIcon } from "lucide-react";
import { education, email, experience, projects, resume, skills, socials } from "../portfolio";

const shortcuts = ["whoami", "skills", "projects", "experience", "contact"];
const commands = [...shortcuts, "education", "resume", "github", "help", "clear", "theme"];

function Profile() {
  return (
    <div className="code">
      <div>
        <b>const</b> <em>developer</em> = <i>{"{"}</i>
      </div>
      <div>
        name: <span>"Mohammad Uvaiz"</span>,
      </div>
      <div>
        role: <span>"Full-stack Developer"</span>,
      </div>
      <div>
        location: <span>"Jaipur, India"</span>,
      </div>
      <div>
        stack: [<span>"React"</span>, <span>"Next.js"</span>, <span>"Node.js"</span>],
      </div>
      <div>
        data: [<span>"PostgreSQL"</span>, <span>"Prisma"</span>, <span>"MongoDB"</span>],
      </div>
      <div>
        currentlyAt: <span>"AICAN"</span>
      </div>
      <div>
        <i>{"}"}</i>;
      </div>
    </div>
  );
}

function Output({ command }) {
  switch (command) {
    case "whoami":
      return <Profile />;
    case "skills":
      return Object.entries(skills).map(([group, items]) => (
        <div key={group}>
          <strong>{group}</strong> — {items.join(", ")}
        </div>
      ));
    case "projects":
      return projects.map((p) => (
        <div key={p.name}>
          <a href={"#" + p.id}>{p.name}</a> — {p.category}
        </div>
      ));
    case "experience":
      return experience.map((job) => (
        <p key={job.role}>
          <strong>{job.role}</strong> @ {job.company}
          <br />
          {job.dates}
        </p>
      ));
    case "education":
      return (
        <>
          <strong>{education.degree}</strong>
          <br />
          {education.school}
          <br />
          {education.dates}
        </>
      );
    case "resume":
      return (
        <a href={resume} download>
          Download Mohammad Uvaiz’s résumé (PDF)
        </a>
      );
    case "github":
      return <a href="#activity">View my GitHub contributions ↓</a>;
    case "contact":
      return (
        <>
          <a href={"mailto:" + email}>{email}</a>
          {Object.entries(socials).map(([s, url]) => (
            <div key={s}>
              <a href={url}>{s} ↗</a>
            </div>
          ))}
        </>
      );
    case "help":
      return (
        <>
          Type a command and press Enter.
          <br />
          {commands.join(" · ")}
          <br />
          Use ↑ and ↓ to recall commands.
        </>
      );
    case "theme":
      return "Theme switched.";
    case "clear":
      return null;
    default:
      return (
        <>
          Unknown command. Type <strong>help</strong> to see available commands.
        </>
      );
  }
}

function Prompt() {
  return (
    <span className="prompt">
      uvaiz<span>@</span>portfolio<b>:~</b>$
    </span>
  );
}

export default function Terminal({ toggleTheme }) {
  const [command, setCommand] = useState("whoami");
  const [value, setValue] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const history = useRef([]);
  const index = useRef(0);
  const screen = useRef(null);
  const timer = useRef(null);

  function run(raw) {
    const next = raw.trim().toLowerCase();
    if (!next) return;
    if (next === "theme") toggleTheme();
    history.current.push(next);
    index.current = history.current.length;
    setCommand(next);
    setValue("");
    setCopyStatus("");
    screen.current.scrollTop = 0;
  }

  function onKey(e) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const step = e.key === "ArrowUp" ? -1 : 1;
      index.current = Math.min(history.current.length, Math.max(0, index.current + step));
      setValue(history.current[index.current] || "");
    }
    if (e.key === "Tab" && value) {
      const matches = commands.filter((c) => c.startsWith(value.toLowerCase()));
      if (matches.length === 1 && matches[0] !== value && !e.shiftKey) {
        e.preventDefault();
        setValue(matches[0]);
      }
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(screen.current.innerText);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy unavailable");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyStatus(""), 1800);
  }

  return (
    <div className="console-wrap">
      <section className="console" aria-label="Interactive portfolio terminal">
        <div className="titlebar">
          <div className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>
            <PromptIcon size={16} /> uvaiz@portfolio: ~
          </span>
          <button
            type="button"
            aria-label="Copy terminal output"
            title="Copy terminal output"
            onClick={copy}
            disabled={command === "clear"}
          >
            {copyStatus === "Copied" ? <Check size={16} /> : <Copy size={16} />}
          </button>
          {copyStatus && <small role="status">{copyStatus}</small>}
        </div>
        <div className="screen" ref={screen} aria-live="polite" aria-atomic="true">
          {command !== "clear" && (
            <>
              <div>
                <Prompt /> {command}
              </div>
              <div className="output" key={command}>
                <Output command={command} />
              </div>
            </>
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
          }}
        >
          <Prompt />
          <input
            aria-label="Terminal command"
            maxLength={64}
            spellCheck="false"
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            placeholder="Type 'help' to start..."
          />
        </form>
        <div className="shortcuts">
          {shortcuts.map((c) => (
            <button key={c} aria-pressed={command === c} onClick={() => run(c)}>
              {c}
            </button>
          ))}
        </div>
      </section>
      <div className="note" aria-hidden="true">
        Try a command!
        <svg viewBox="0 0 67 43">
          <path d="M2 37C49 41 52 13 34 17C16 21 57 42 61 3M50 11 61 3 65 16" />
        </svg>
      </div>
    </div>
  );
}
