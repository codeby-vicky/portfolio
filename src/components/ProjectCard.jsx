import { ArrowUpRight, ArrowRight, Github } from "lucide-react";
import ProjectArt from "./ProjectArt";
import { Tags } from "./Section";
export default function ProjectCard({ project: p, onSelect }) {
  return (
    <article className={p.featured ? "project panel" : "archive-item"}>
      {p.featured &&
        (p.image ? (
          <img src={p.image} loading="lazy" alt={p.name + " screenshot"} />
        ) : (
          <ProjectArt id={p.id} />
        ))}
      <div className="project-info">
        <span className="mono">{p.badge}</span>
        <h3>{p.name}</h3>
        {p.featured && (
          <>
            <p>{p.description}</p>
            <Tags items={p.tags.slice(0, 4)} />
          </>
        )}
      </div>
      <div className="project-actions">
        <button aria-label={"View details for " + p.name} aria-haspopup="dialog" onClick={onSelect}>
          View details <ArrowRight />
        </button>
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener">
            <Github /> GitHub
          </a>
        )}
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener">
            Render demo <ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}
