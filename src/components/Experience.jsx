import Reveal from "./Reveal";
import Section, { Tags } from "./Section";
import { profile } from "../data/profile";
import "./Experience.css";
const CONTRIBUTIONS = [
  {
    title: "Chatbot & LLM Integration",
    text: "Built a chatbot-based form generator that converts natural language input into structured digital forms, integrating a local LLM via Ollama.",
  },
  {
    title: "Backend Implementation",
    text: "Designed and implemented REST API endpoints using Python and Flask, with CRUD operations and SQL/SQLite integration.",
  },
  {
    title: "Debugging & Validation",
    text: "Participated in debugging, testing, and validation activities, following structured SDLC practices to improve reliability.",
  },
  {
    title: "Team Collaboration",
    text: "Coordinated with the development team throughout implementation, communicating status and confirming requirements.",
  },
];

export default function Experience() {
  return (
    <Section number="02" title="Professional experience" id="experience">
      <div className="timeline">
        <Reveal as="article">
          <div className="mono">
            {profile.employmentStart ? profile.employmentStart + " – Present" : "Current Position"}
          </div>
          <div>
            <h3>{profile.designation}</h3>
            <strong>{profile.company}</strong>
            <p className="office">{profile.officeLocation}</p>
            <p>{profile.currentFocus}</p>
            <Tags items={["Sage X3 ERP", "Enterprise applications", "Business processes"]} />
          </div>
        </Reveal>
        <Reveal as="article" delay={80}>
          <div className="mono">May 2025 – June 2025</div>
          <div>
            <h3>Full-Stack Python Intern</h3>
            <strong>Approtech R&amp;D Solutions Pvt. Ltd.</strong>
            <p>
              I built the backend for FormGen PRO in Python and Flask, then added a chatbot that
              turns a description into a digital form using a local language model.
            </p>
            <Tags items={["Python", "Flask", "REST APIs", "SQLite", "Ollama"]} />
            <details>
              <summary>Internship contributions</summary>
              {CONTRIBUTIONS.map((c) => (
                <div key={c.title}>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              ))}
            </details>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
