import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import CTASection from "../components/CTASection";
import TechOraStudioDetails from "../components/TechOraStudioDetails";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);
  const isPlannedInitiative = project?.planned === true;

  useEffect(() => {
    document.title = project
      ? `${project.title} | ${project.planned ? "Future Vision" : "Case Study"} — Muhammad Muhadis`
      : "Project Not Found | Muhammad Muhadis";
  }, [project]);

  if (!project) {
    return (
      <section className="case-not-found">
        <h1>Project not found</h1>
        <p>The case study you are looking for does not exist.</p>
        <Link to="/projects" className="button-primary">
          Back to all projects <span aria-hidden="true">↗</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="case-hero">
        <div className="case-hero-inner">
          <Link to="/projects" className="case-back-link">
            ← All projects
          </Link>
          <div className="case-meta mono-label">
            <span>
              {project.category} · {project.projectType}
            </span>
            <span>{project.status}</span>
          </div>
          <h1>{project.title}</h1>
          <p>{project.shortIntro}</p>
          <div className="case-actions">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                Open live project <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
              >
                View GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="page-content">
        <div className="case-content">
          {project.image && (
            <div className="case-visual">
              <img src={project.image} alt={`${project.title} interface`} />
            </div>
          )}

          {isPlannedInitiative ? (
            <TechOraStudioDetails />
          ) : (
            <>
              <div className="case-columns">
                <div>
                  <p className="mono-label section-label">01 / The problem</p>
                  <h2>Why this needed to exist</h2>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <p className="mono-label section-label">02 / The objective</p>
                  <h2>What success looked like</h2>
                  <p>{project.objective}</p>
                </div>
              </div>

              <div className="case-details">
                <div>
                  <p className="mono-label section-label">03 / The build</p>
                  <h2>Solution &amp; implementation</h2>
                  <p>{project.solution}</p>
                  <p>{project.implementationDetails}</p>
                  {project.role && (
                    <p>
                      <strong>My role:</strong> {project.role}
                    </p>
                  )}
                </div>
                <div>
                  <p className="mono-label section-label">04 / In the product</p>
                  <h2>Key features</h2>
                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  {project.technologies.length > 0 && (
                    <>
                      <h3 className="mono-label">Technologies used</h3>
                      <div className="case-technology-list">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      <CTASection />
    </>
  );
}
