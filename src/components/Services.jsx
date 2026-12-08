const SERVICES = [
  {
    number: "01",
    title: "Custom Software Development",
    description:
      "Development of custom software solutions designed around specific business workflows, requirements, and operational needs.",
    examples: [
      "Business management systems",
      "Administrative platforms",
      "Custom dashboards",
      "Internal management tools",
      "Data management applications",
    ],
  },
  {
    number: "02",
    title: "Full-Stack Web Applications",
    description:
      "Development of complete web applications with modern frontend interfaces and reliable backend functionality.",
    examples: [
      "SaaS applications",
      "User dashboards",
      "Authentication systems",
      "REST API integrations",
      "Database-driven applications",
    ],
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "Modern, responsive, professional websites that help businesses establish a strong online presence.",
    examples: [
      "Business websites",
      "Portfolio websites",
      "Company websites",
      "Landing pages",
      "Service-based websites",
    ],
  },
  {
    number: "04",
    title: "Backend and API Development",
    description:
      "Development of structured backend systems, database operations, authentication, and API integrations.",
    examples: [
      "Django backend development",
      "Django REST Framework APIs",
      "Laravel applications",
      "Database integration",
      "Backend functionality",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="border-t border-gray-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
            Services
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Practical Digital Solutions Built Around{" "}
            <span className="font-serif-display font-normal italic text-blue-600">
              Real Business Needs
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            I help businesses and individuals turn ideas into reliable,
            maintainable software—focusing on clarity, usability, and clean
            engineering.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="group relative flex flex-col justify-between rounded-2xl border border-gray-200 bg-[#FAFAF8] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg hover:shadow-gray-900/5 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs font-semibold text-blue-600">
                    {service.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-gray-300 transition-colors group-hover:bg-blue-600" />
                </div>

                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-gray-200/80 pt-5">
                {service.examples.map((example) => (
                  <li
                    key={example}
                    className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700"
                  >
                    {example}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
