import { profile } from "../data/profile";
import Reveal from "./Reveal";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal className="section-header">
          <p className="eyebrow">Career</p>

          <h2 className="section-title">
            Professional <span className="accent">experience</span>
          </h2>
        </Reveal>

        <Reveal className="exp-card panel v2-current">
          <p className="eyebrow">
            <span className="v2-status" />
            Current position · {profile.start}
          </p>

          <h3>{profile.role}</h3>

          <p className="v2-company">{profile.company}</p>

          <p className="exp-card__period">
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            {profile.start}
          </p>

          <p className="exp-card__desc">
            Currently developing practical knowledge of Sage X3 ERP,
            enterprise application customization and business
            processes through professional training.
          </p>

          <div className="v2-tags">
            {[
              "Sage X3 ERP",
              "ERP Customization",
              "Business Processes",
            ].map((skill) => (
              <span className="tag" key={skill}>{skill}</span>
            ))}
          </div>
        </Reveal>

        <Reveal className="exp-card panel">
          <p className="eyebrow">Previous experience</p>

          <h3>Full-Stack Python Intern</h3>

          <p className="v2-company">
            Approtech R&D Solutions Pvt. Ltd.
          </p>

          <p className="exp-card__period">
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            <span>May 2025 – June 2025</span>
          </p>

          <p className="exp-card__desc">
            Developed backend features for FormGen PRO using Python
            and Flask. Integrated a local LLM through Ollama to
            generate digital forms from natural language.
          </p>

          <div className="v2-tags">
            {[
              "Python",
              "Flask",
              "REST APIs",
              "Ollama",
              "SQLite",
            ].map((skill) => (
              <span className="tag" key={skill}>{skill}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}