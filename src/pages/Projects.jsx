import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { PROJECTS } from "../data/projects";

const CATEGORIES = [
  "All",
  "Full-Stack Web Application",
  "Custom Management System",
  "Web Platform",
  "API Application",
  "Backend & Data System",
  "Personal Brand",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "Projects | Muhammad Muhadis — Software Engineer";
  }, []);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio Work"
        title="Projects &"
        italicAccent="Case Studies"
        description="Selected software projects, from full-stack applications to backend systems."
      />

      <section className="bg-[#FAFAF8] py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Category Filter */}
          <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  activeCategory === category
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                {category}
                {category === "All" && (
                  <span className="ml-1.5 text-[10px] opacity-70">
                    {PROJECTS.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
