import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { PROJECTS } from "../data/projects";

const CATEGORIES = [
  "All",
  ...new Set(PROJECTS.map((project) => project.category)),
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "Projects | Muhammad Muhadis — Software Engineer";
  }, []);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);
  const projectGroups = [
    {
      title: "Completed & live",
      eyebrow: "Delivered work",
      projects: filtered.filter(
        (project) => !project.planned && ["Completed", "Live"].includes(project.status)
      ),
    },
    {
      title: "In progress",
      eyebrow: "Active development",
      projects: filtered.filter(
        (project) =>
          !project.planned &&
          !["Completed", "Live"].includes(project.status)
      ),
    },
    {
      title: "Planned initiatives",
      eyebrow: "Future concepts",
      projects: filtered.filter((project) => project.planned),
    },
  ].filter((group) => group.projects.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Selected work / Case studies"
        title="A closer look at"
        italicAccent="what I build"
        description="A working collection of completed, in-progress, and planned work—with clear status for shipped projects and future ideas."
      />
      <section className="page-content">
        <div className="page-inner">
          <div className="project-filter" aria-label="Filter projects">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`filter-chip${activeCategory === category ? " is-active" : ""}`}
                aria-pressed={activeCategory === category}
              >
                {category}
                {category === "All" && ` · ${PROJECTS.length}`}
              </button>
            ))}
          </div>
          <div className="project-groups">
            {projectGroups.map((group) => (
              <section key={group.title} className="project-group">
                <div className="project-group-heading">
                  <p className="mono-label section-label">{group.eyebrow}</p>
                  <h2>{group.title}</h2>
                </div>
                <div className="project-listing-grid">
                  {group.projects.map((project, index) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
