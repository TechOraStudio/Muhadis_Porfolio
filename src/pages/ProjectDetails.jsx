import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import CTASection from "../components/CTASection";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = project
      ? `${project.title} | Case Study — Muhammad Muhadis`
      : "Project Not Found | Muhammad Muhadis";
  }, [project]);

  if (!project) {
    return (
      <section className="mx-auto max-w-3xl px-6 pt-36 pb-24 text-center">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Project Not Found
        </h1>
        <p className="mt-3 text-gray-600">
          The project case study you are looking for does not exist.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to All Projects →
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-gray-200/80 bg-[#FAFAF8] pt-32 pb-16 sm:pt-36">
        <div className="mx-auto max-w-5xl px-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            ← Back to Projects
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-600">
              {project.category} · {project.projectType}
            </span>
            <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-800">
              {project.status}
            </span>
          </div>

          <h1 className="mt-3 break-words text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            {project.shortIntro}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Open Live Demo ↗
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50"
              >
                View GitHub Repository ↗
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 space-y-12">
          {project.image && (
            <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="w-full object-cover"
              />
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6">
              <h2 className="text-lg font-bold text-gray-900">Problem</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6">
              <h2 className="text-lg font-bold text-gray-900">Objective</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {project.objective}
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Solution &amp; Implementation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {project.solution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {project.implementationDetails}
              </p>
              <p className="mt-4 text-sm font-semibold text-gray-900">
                Role: <span className="font-normal text-gray-600">{project.role}</span>
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">Key Features</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-gray-900">
                Technologies Used
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-gray-200 bg-[#FAFAF8] px-3 py-1 text-xs font-semibold text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
