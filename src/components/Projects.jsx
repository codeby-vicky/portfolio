import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";
import "./Projects.css";

export default function Projects() {
  const professional = projects.filter((p) => p.category === "professional");
  const personal = projects.filter((p) => p.category === "personal");

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">ls projects/</p>
            <h2 className="section-title">
              Featured <span className="accent">work</span>
            </h2>
            <p className="section-sub">
              A selection of self-built systems spanning backend engineering,
              applied AI, and developer tooling.
            </p>
          </div>
        </Reveal>

        <div className="projects__group">
          <Reveal>
            <div className="projects__group-header">
              <span className="projects__group-title">
                <span className="accent">01</span> Professional Projects
              </span>
              <span className="projects__group-sub">production-grade, fresher-portfolio flagships</span>
            </div>
          </Reveal>
          <div className="projects__grid">
            {professional.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 70}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="projects__group">
          <Reveal>
            <div className="projects__group-header">
              <span className="projects__group-title">
                <span className="accent">02</span> Personal Projects
              </span>
              <span className="projects__group-sub">independent builds &amp; experiments</span>
            </div>
          </Reveal>
          <div className="projects__grid">
            {personal.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 70}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
