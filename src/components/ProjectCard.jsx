import { Link } from "react-router-dom";

export default function ProjectCard({ project, index }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-gray-200/90 bg-white shadow-[0_14px_40px_-28px_rgba(15,23,42,0.42)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_28px_60px_-30px_rgba(37,99,235,0.32)]">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block h-44 w-full overflow-hidden border-b border-gray-100 bg-gray-100 sm:h-56"
      >
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 via-transparent to-transparent" />
          </>
        ) : (
          <div className="bg-editorial-grid flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 p-5 text-center">
            <span className="font-mono-code rounded-lg border border-blue-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-blue-600 shadow-sm">
              0{index + 1}
            </span>
            <p className="mt-3 max-w-[18rem] text-lg font-bold text-gray-900">
              {project.title}
            </p>
            <p className="mt-1 text-xs font-medium text-gray-500">{project.category}</p>
          </div>
        )}

        <span className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full border border-white/80 bg-white/95 px-3 py-1 text-[10px] font-bold leading-4 text-gray-800 shadow-sm backdrop-blur-sm sm:right-4 sm:top-4 sm:text-[11px]">
          {project.status}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
        <div>
          <p className="break-words font-mono-code text-[10px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-blue-600 sm:text-xs">
            {project.category} · {project.projectType}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-tight text-gray-900 sm:text-2xl">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-blue-600"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            {project.shortIntro}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-semibold text-gray-700"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-semibold text-gray-500">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-blue-600 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            View Case Study <span aria-hidden="true">→</span>
          </Link>

          <div className="flex items-center gap-2 sm:ml-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-9 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50"
              >
                GitHub ↗
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-9 rounded-lg bg-gray-900 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-600"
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
