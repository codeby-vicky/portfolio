import Reveal from "./Reveal";
import "./About.css";

const EXPERTISE = [
  {
    icon: "fa-solid fa-diagram-project",
    accent: "amber",
    title: "Backend & Full-Stack",
    text: "Designing REST APIs and full-stack systems with Java/Spring Boot and Python/Flask, now extending into React on the frontend.",
  },
  {
    icon: "fa-solid fa-brain",
    accent: "teal",
    title: "AI-Integrated Systems",
    text: "Building applications with local LLM integration, document intelligence, and computer vision — practical AI, not just theory.",
  },
  {
    icon: "fa-solid fa-database",
    accent: "amber",
    title: "Data & Document Processing",
    text: "Designing data pipelines and document-processing systems for structured information extraction and querying.",
  },
  {
    icon: "fa-solid fa-gears",
    accent: "teal",
    title: "Automation Tooling",
    text: "Building developer tools and automation systems that streamline workflows and remove repetitive manual work.",
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">About Me</p>
            <h2 className="section-title">
              About <span className="accent">me</span>
            </h2>
          </div>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__image-col">
            <div className="about__image-wrap">
              <img src="/profile.jpg" alt="Vignesh M N" className="about__img" />
            </div>
            <div className="about__stats">
              <div className="about__stat">
                <span className="about__stat-num">8+</span>
                <span className="about__stat-label">projects</span>
              </div>
              <div className="about__stat">
                <span className="about__stat-num">9.02</span>
                <span className="about__stat-label">cgpa</span>
              </div>
              <div className="about__stat">
                <span className="about__stat-num">2026</span>
                <span className="about__stat-label">graduate</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="about__text-col" delay={100}>
            <p>
              I'm a Full Stack Developer and AI Engineer with a B.Tech in Information
              Technology (2026), focused on backend system design, full-stack product
              development, and practical AI-driven applications.
            </p>
            <p>
              Over the past four years I've built real, working systems spanning
              backend architectures, document intelligence engines, AI automation
              tools, and full-stack web applications — working primarily with Java,
              Spring Boot, Python, and React on the frontend.
            </p>
            <p>
              I care about writing software that's clean, well-structured, and
              genuinely useful — and I enjoy applying generative AI and computer
              vision to solve real, practical problems rather than building for
              novelty's sake.
            </p>

            <div className="about__tags">
              {["Java", "Spring Boot", "Python", "React.js", "Flask", "REST APIs", "Generative AI", "OCR"].map(
                (t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                )
              )}
            </div>
          </Reveal>
        </div>

        <div className="about__expertise">
          {EXPERTISE.map((e, i) => (
            <Reveal key={e.title} delay={i * 80} className="expertise-card panel">
              <div className={`expertise-card__icon expertise-card__icon--${e.accent}`}>
                <i className={e.icon}></i>
              </div>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
