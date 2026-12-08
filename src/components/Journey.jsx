const JOURNEY_ITEMS = [
  {
    category: "Organizational Involvement",
    role: "Chief of Staff · Application Team Member · Council Member",
    organization: "IUB DoIT — CAIPSD",
    description:
      "Involved in application-related activities, team coordination, administrative responsibilities, and trainee data management.",
    tags: ["Team Coordination", "Administration", "Trainee Data Management"],
  },
  {
    category: "Virtual Training & Internship",
    role: "Python Programming Intern (Remote)",
    organization: "Syntecxhub — One-Month Program",
    description:
      "Completed a focused one-month remote virtual training and internship program centered on Python programming fundamentals and practical exercises.",
    tags: ["Python", "Remote Internship", "Problem Solving"],
  },
  {
    category: "Learning & Development",
    role: "Full-Stack & Software Engineering Progression",
    organization: "Independent Projects & Academic Study",
    description:
      "Continuous hands-on progression across frontend development (HTML, CSS, JavaScript, React), backend engineering (Python, Django, REST APIs, Laravel), and core software engineering concepts.",
    tags: ["React", "Django", "Laravel", "REST APIs", "OOP"],
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="border-t border-gray-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
            Experience &amp; Journey
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Professional{" "}
            <span className="font-serif-display font-normal italic text-blue-600">
              Journey &amp; Involvement
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            A clear overview of my organizational responsibilities, virtual
            internship training, and ongoing technical development.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          {JOURNEY_ITEMS.map((item) => (
            <article
              key={item.role}
              className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-md sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {item.category}
                </span>
                <span className="text-xs font-medium text-gray-500">
                  {item.organization}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-gray-900">
                {item.role}
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
                {item.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
