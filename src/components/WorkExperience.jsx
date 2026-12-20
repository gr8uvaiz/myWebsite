import { BriefcaseBusiness, GraduationCap, Download } from "lucide-react";
import { education, experience, resume } from "../portfolio";

export default function WorkExperience() {
  return (
    <section className="section" id="experience">
      <div className="project-title">
        <h2>
          <BriefcaseBusiness />
          Experience
        </h2>
        <a href={resume} download>
          <Download size={16} /> Résumé (PDF)
        </a>
      </div>
      {experience.map((job) => (
        <article className="job" key={job.role}>
          <div>
            <h3>
              {job.role} <span>at {job.company}</span>
            </h3>
            <p>{job.dates}</p>
          </div>
          <ul>
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>
      ))}
      <section className="section" id="education">
        <h2>
          <GraduationCap />
          Education
        </h2>
        <div className="job">
          <div>
            <h3>{education.degree}</h3>
            <p>{education.dates}</p>
          </div>
          <span>{education.school}</span>
        </div>
      </section>
    </section>
  );
}
