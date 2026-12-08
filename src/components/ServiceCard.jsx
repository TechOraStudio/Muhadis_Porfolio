import { Link } from "react-router-dom";

export default function ServiceCard({ service, compact = false }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg hover:shadow-gray-900/5 sm:p-7">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-xs font-semibold text-blue-600">
            {service.number}
          </span>
          <span className="h-2 w-2 rounded-full bg-gray-300 transition-colors group-hover:bg-blue-600" />
        </div>

        <h3 className="mt-4 text-xl font-bold text-gray-900">
          <Link
            to="/services"
            className="transition-colors group-hover:text-blue-600 focus:outline-none"
          >
            {service.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
          {compact ? service.shortDescription : service.fullDescription}
        </p>
      </div>

      {!compact && (
        <div className="mt-6 space-y-4 border-t border-gray-200/80 pt-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              What I Develop
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {service.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Technologies
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {compact && (
        <div className="mt-5 pt-3 border-t border-gray-200/70">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Learn more <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </article>
  );
}
