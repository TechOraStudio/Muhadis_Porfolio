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

  return (
    <>
      <PageHeader
        eyebrow="Selected work / Case studies"
        title="A closer look at"
        italicAccent="what I build"
        description="A working collection of personal, academic, and demonstration projects—each shaped around a concrete problem and a practical solution."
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
          <div className="project-listing-grid">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
