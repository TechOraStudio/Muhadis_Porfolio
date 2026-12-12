import { Link } from "react-router-dom";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <article className="project-card">
      <Link
        to={`/projects/${project.slug}`}
        className="project-card-visual"
        aria-label={`View ${project.title} project details`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
          />
        ) : (
          <span className="project-card-placeholder">
            <span className="mono-label">
              {project.planned ? "Future vision" : `Case study / 0${index + 1}`}
            </span>
            <strong>{project.title}</strong>
          </span>
        )}
        <span className="project-status">{project.status}</span>
      </Link>

      <div className="project-card-body">
        <span className="project-card-meta">
          {project.category} · {project.projectType}
        </span>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{project.shortIntro}</p>
        {project.technologies.length > 0 && (
          <div className="project-card-tech">
            {project.technologies.slice(0, 4).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
            {project.technologies.length > 4 && (
              <span>+{project.technologies.length - 4}</span>
            )}
          </div>
        )}
        <div className="project-card-actions">
          <Link to={`/projects/${project.slug}`}>
            {project.planned ? "Explore the vision" : "View case study"}{" "}
            <span aria-hidden="true">↗</span>
          </Link>
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
              >
                GitHub ↗
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
              >
                Live ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
