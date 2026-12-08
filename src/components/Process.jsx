const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand the client's business, requirements, goals, and core problems.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Define the solution, project structure, technologies, features, and development approach.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Create a clear, responsive, user-friendly interface tailored to the user flow.",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Build frontend components, backend functionality, APIs, and database operations.",
  },
  {
    step: "05",
    title: "Testing",
    description:
      "Test functionality, responsiveness, user flows, and resolve issues before release.",
  },
  {
    step: "06",
    title: "Delivery",
    description:
      "Prepare the application for deployment and hand over the completed work cleanly.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="border-t border-gray-200/80 bg-[#FAFAF8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
            Development Process
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            How I Bring{" "}
            <span className="font-serif-display font-normal italic text-blue-600">
              Ideas to Life
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            A structured, transparent workflow from initial discovery to final
            delivery.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md sm:p-7"
            >
              <span className="font-mono-code inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-bold text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
