import { readFile, writeFile } from "node:fs/promises";
import { socials } from "../src/portfolio.js";

const file = new URL("../src/activity.json", import.meta.url);
const username = new URL(socials.GitHub).pathname.slice(1);

// GitHub serves its public calendar as HTML. Match days by ID, since table rows
// are grouped by weekday and not in chronological order.
async function getCalendar() {
  const response = await fetch("https://github.com/users/" + username + "/contributions", {
    signal: AbortSignal.timeout(7000),
    headers: { "Accept-Language": "en" },
  });
  if (!response.ok) throw new Error("GitHub returned " + response.status);
  const html = await response.text();
  const counts = new Map();
  for (const [, id, label] of html.matchAll(
    /<tool-tip\b[^>]* for="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g,
  )) {
    counts.set(id, label === "No" ? 0 : Number(label.replaceAll(",", "")));
  }
  const days = [];
  for (const [cell, date] of html.matchAll(/<td\b[^>]* data-date="([\d-]+)"[^>]*>/g)) {
    const id = cell.match(/ id="([^"]+)"/)?.[1];
    const level = cell.match(/ data-level="([0-4])"/)?.[1];
    const count = counts.get(id);
    if (!level || !Number.isInteger(count)) throw new Error("Missing contribution data");
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (
    days.length < 365 ||
    days.length > 372 ||
    days.some(({ date }, i) => Date.parse(date) !== Date.parse(days[0].date) + i * 86400000)
  ) {
    throw new Error("Incomplete contribution calendar");
  }
  return {
    start: days[0].date,
    counts: days.map((d) => d.count),
    levels: days.map((d) => d.level).join(""),
  };
}

try {
  const calendar = await getCalendar();
  await writeFile(file, JSON.stringify(calendar) + "\n");
} catch (error) {
  // Keep the dated, checked-in snapshot usable for offline builds.
  await readFile(file);
  console.warn("Using saved GitHub activity.", error.message);
}
