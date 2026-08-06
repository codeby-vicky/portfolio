import Reveal from "./Reveal";
import "./Experience.css";

const CONTRIBUTIONS = [
  {
    icon: "fa-solid fa-robot",
    title: "Chatbot & LLM Integration",
    text: "Built a chatbot-based form generator that converts natural language input into structured digital forms, integrating a local LLM via Ollama.",
  },
  {
    icon: "fa-solid fa-server",
    title: "Backend Implementation",
    text: "Designed and implemented REST API endpoints using Python and Flask, with CRUD operations and SQL/SQLite integration.",
  },
  {
    icon: "fa-solid fa-vial",
    title: "Debugging & Validation",
    text: "Participated in debugging, testing, and validation activities, following structured SDLC practices to improve reliability.",
  },
  {
    icon: "fa-solid fa-people-arrows",
    title: "Team Collaboration",
    text: "Coordinated with the development team throughout implementation, communicating status and confirming requirements.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">cat experience.log</p>
            <h2 className="section-title">
              Work <span className="accent">experience</span>
            </h2>
          </div>
        </Reveal>

        <Reveal className="exp-card panel">
          <div className="exp-card__header">
            <div className="exp-card__icon">
              <i className="fa-solid fa-briefcase"></i>
            </div>
            <div>
              <h3>Full-Stack Python Intern</h3>
              <div className="exp-card__company">
                <i className="fa-solid fa-building"></i> Approtech R&amp;D Solutions Pvt. Ltd.
              </div>
              <div className="exp-card__period">
                <i className="fa-regular fa-calendar"></i> May 2025 – June 2025
              </div>
            </div>
          </div>

          <p className="exp-card__desc">
            Worked on FormGen PRO, an AI-powered form generation platform —
            building the backend in Python and Flask, then extending it with a
            chatbot-based form generator using a local LLM via Ollama.
          </p>

          <div className="exp-card__grid">
            {CONTRIBUTIONS.map((c) => (
              <div className="exp-contrib" key={c.title}>
                <div className="exp-contrib__icon">
                  <i className={c.icon}></i>
                </div>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
