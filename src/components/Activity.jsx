import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { socials } from "../portfolio";
import calendar from "../activity.json";
import "./activity.css";

const { start, counts, levels } = calendar;
const first = new Date(start);
const offset = first.getUTCDay();
const weeks = Math.ceil((offset + counts.length) / 7);
const total = counts.reduce((sum, count) => sum + count, 0);
const format = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const days = counts.map((count, i) => {
  const date = new Date(first.getTime() + i * 86400000);
  const label = format.format(date);
  return {
    label,
    detail: label + " · " + count + (count === 1 ? " contribution" : " contributions"),
    column: Math.floor((offset + i) / 7) + 1,
    row: ((offset + i) % 7) + 1,
    monthStart: date.getUTCDate() === 1,
  };
});

export default function Activity() {
  const scroll = useRef(null);
  const [selected, setSelected] = useState(days.length - 1);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, []);

  function navigate(event) {
    const shifts = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    const step = shifts[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(days.length - 1, selected + step));
    event.currentTarget.children[next].focus();
  }

  return (
    <section className="section activity" id="activity">
      <h2>
        <Github />
        GitHub activity
      </h2>
      <div className="calendar" style={{ "--weeks": weeks }}>
        <div className="activity-head">
          <div>
            <strong>{total.toLocaleString("en-US")} contributions</strong>
            <p>
              {days[0].label} – {days.at(-1).label}
            </p>
          </div>
          <a href={socials.GitHub} target="_blank" rel="noreferrer">
            @gr8uvaiz <ArrowUpRight size={16} />
          </a>
        </div>
        <div ref={scroll} className="calendar-scroll">
          <div className="year">
            <div className="months" aria-hidden="true">
              {days
                .filter((d) => d.monthStart && d.column <= weeks - 2)
                .map((d) => (
                  <span key={d.label} style={{ gridColumn: d.column + " / span 3" }}>
                    {d.label.slice(0, 3)}
                  </span>
                ))}
            </div>
            <div
              className="days"
              role="group"
              aria-label="Daily contributions. Use the arrow keys to explore dates."
              onKeyDown={navigate}
              onMouseLeave={() => setHover(null)}
            >
              {days.map((day, i) => (
                <button
                  key={day.label}
                  aria-label={day.detail}
                  title={day.detail}
                  tabIndex={selected === i ? 0 : -1}
                  onFocus={() => {
                    setHover(null);
                    setSelected(i);
                  }}
                  onClick={() => setSelected(i)}
                  onMouseEnter={() => setHover(i)}
                  style={{ gridColumn: day.column, gridRow: day.row }}
                  data-level={levels[i]}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="activity-foot">
          <span>{days[hover ?? selected].detail}</span>
          <div aria-hidden="true">
            Less{" "}
            {[0, 1, 2, 3, 4].map((level) => (
              <i key={level} data-level={level} />
            ))}{" "}
            More
          </div>
        </div>
      </div>
    </section>
  );
}
