export default function ProjectCard({ project }) {
  return (
    <div className={`project-card panel ${project.featured ? "project-card--featured" : ""}`}>
      <div className="project-card__top">
        <div className={`project-card__icon project-card__icon--${project.accent}`}>
          <i className={project.icon}></i>
        </div>
        {project.live && <span className="project-card__live-dot" title="Live"></span>}
      </div>

      <span className="project-card__badge">{project.badge}</span>
      <h3 className="project-card__title">{project.name}</h3>
      <p className="project-card__desc">{project.description}</p>
      <p className="project-card__detail">{project.detail}</p>

      <div className="project-card__tags">
        {project.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="project-card__actions">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener"
            className="btn btn-primary project-card__live"
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener"
            className="btn btn-outline project-card__code"
          >
            <i className="fa-brands fa-github"></i> Code
          </a>
        )}
      </div>
    </div>
  );
}
