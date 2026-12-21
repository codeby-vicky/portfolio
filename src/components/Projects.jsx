import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Section, { Tags } from "./Section";
import Dialog from "./Dialog";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";
import "./Projects.css";

export default function Projects({ archive = false }) {
  const [filter, setFilter] = useState("All");
  const [selected, select] = useState(null);
  const group = projects.filter((p) => p.featured !== archive);
  const filters = ["All", ...new Set(group.flatMap((p) => p.categories))];
  const visible = group.filter((p) => filter === "All" || p.categories.includes(filter));
  return (
    <Section
      number={archive ? "06" : "03"}
      id={archive ? "archive" : "projects"}
      title={archive ? "Project archive" : "Selected engineering projects"}
    >
      {!archive && (
        <div className="filters" role="group" aria-label="Filter selected projects">
          {filters.map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
          <a href="#archive">Project archive ↓</a>
        </div>
      )}
      <div className={archive ? "archive" : "project-grid"}>
        {visible.map((p) => (
          <Reveal key={p.id}>
            <ProjectCard project={p} onSelect={() => select(p)} />
          </Reveal>
        ))}
      </div>
      {selected && (
        <Dialog onClose={() => select(null)}>
          <span className="mono">{selected.badge}</span>
          <h2 id="dialog-title">{selected.name}</h2>
          <p>{selected.description}</p>
          <h3>Problem and approach</h3>
          <p>{selected.detail}</p>
          {selected.contribution && (
            <>
              <h3>My contribution</h3>
              <p>{selected.contribution}</p>
            </>
          )}
          <Tags items={selected.tags} />
          {selected.github && (
            <a className="btn" href={selected.github} target="_blank" rel="noopener">
              View on GitHub <ArrowUpRight />
            </a>
          )}
          {selected.live && (
            <a className="btn" href={selected.live} target="_blank" rel="noopener">
              Render demo <ArrowUpRight />
            </a>
          )}
        </Dialog>
      )}
    </Section>
  );
}
