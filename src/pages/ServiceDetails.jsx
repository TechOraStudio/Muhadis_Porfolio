import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import CTASection from "../components/CTASection";
import MDOrb from "../components/MDOrb";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";
import { SERVICES } from "../data/services";

const RELATED_PROJECTS = {
  "custom-software": ["school-management", "taskflow"],
  "full-stack-web": ["taskflow", "community-blog"],
  "business-websites": ["developer-portfolio", "community-blog"],
  "backend-api": ["taskflow", "school-management"],
};

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.id === slug);

  useEffect(() => {
    document.title = service
      ? `${service.title} | Services — Muhammad Muhadis`
      : "Service Not Found | Muhammad Muhadis";
  }, [service]);

  if (!service) {
    return (
      <section className="case-not-found">
        <h1>Service not found</h1>
        <p>This service page does not exist.</p>
        <Link to="/services" className="button-primary">
          Browse services <span aria-hidden="true">↗</span>
        </Link>
      </section>
    );
  }

  const projectSlugs = RELATED_PROJECTS[service.id] ?? [];
  const relatedProjects = projectSlugs
    .map((projectSlug) =>
      PROJECTS.find((project) => project.slug === projectSlug)
    )
    .filter(Boolean);

  return (
    <>
      <section className="service-hero">
        <MDOrb className="md-orb-service" />
        <div className="service-hero-inner">
          <Link to="/services" className="service-back-link">
            ← All services
          </Link>
          <div className="service-hero-main">
            <span className="service-number mono-label">
              Service / {service.number}
            </span>
            <h1>{service.title}</h1>
            <p>{service.fullDescription}</p>
            <Link to="/contact" className="button-primary">
              Discuss your project <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className="service-hero-index" aria-hidden="true">
            {service.number}
          </span>
        </div>
      </section>

      <section className="page-content service-page-content">
        <div className="page-inner">
          <div className="service-page-intro">
            <p className="mono-label section-label">The right fit</p>
            <h2>Built around the work your business actually needs to do.</h2>
            <p>{service.approach}</p>
          </div>

          <div className="service-page-columns">
            <section className="service-page-panel">
              <p className="mono-label section-label">01 / The challenge</p>
              <h2>Problems this can solve</h2>
              <ul>
                {service.businessProblems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </section>
            <section className="service-page-panel service-page-deliverables">
              <p className="mono-label section-label">02 / The outcome</p>
              <h2>What I can deliver</h2>
              <ul>
                {service.deliverables.map((deliverable, index) => (
                  <li key={deliverable}>
                    <span>0{index + 1}</span>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="service-stack">
            <div>
              <p className="mono-label section-label">03 / The toolkit</p>
              <h2>Technology chosen for the job.</h2>
            </div>
            <div className="service-stack-list">
              {service.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </section>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="folio-section section-deep">
          <div className="section-topline">
            <div>
              <p className="mono-label section-label">Related work</p>
              <h2>See the thinking in practice.</h2>
            </div>
            <Link to="/projects" className="text-link">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="service-related-projects">
            {relatedProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>
      )}

      <CTASection
        title={`Let's talk about ${service.title.toLowerCase()}.`}
        description="Share a little about your goals, workflow, and timeline. We can work out the right next step together."
        buttonText="Start a conversation"
      />
    </>
  );
}
