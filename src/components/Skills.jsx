import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
} from "react-icons/si";
import { skills } from "../portfolio";
import Terminal from "./Terminal";

const highlights = [
  ["React.js", SiReact, "#50c9ed"],
  ["Next.js", SiNextdotjs],
  ["Node.js", SiNodedotjs, "#72bd55"],
  ["MongoDB", SiMongodb, "#4ab75a"],
  ["PostgreSQL", SiPostgresql, "#508bc1"],
  ["Prisma ORM", SiPrisma],
];

export default function Skills({ toggleTheme }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="skills" id="skills" aria-label="Tech stack">
      <div className="stack">
        <h2>Tech stack</h2>
        <ul>
          {highlights.map((item) => {
            const [name, Icon, color] = item;
            return (
              <li key={name}>
                <Icon size={24} color={color} aria-hidden="true" />
                {name}
              </li>
            );
          })}
        </ul>
        <button
          aria-expanded={expanded}
          aria-controls="skill-groups"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "All skills"} <ChevronDown size={16} />
        </button>
      </div>
      <Terminal toggleTheme={toggleTheme} />
      <dl id="skill-groups" hidden={!expanded}>
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
