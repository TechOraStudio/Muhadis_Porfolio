const SKILL_GROUPS = [
  {
    category: "Frontend Development",
    description: "Building responsive, accessible, and interactive user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Backend Development",
    description: "Designing structured server-side logic, authentication, and APIs.",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "PHP",
      "Laravel",
      "REST APIs",
    ],
  },
  {
    category: "Databases",
    description: "Modeling relational schemas and managing persistent application data.",
    skills: ["MySQL", "SQLite", "PostgreSQL", "Database Fundamentals"],
  },
  {
    category: "Tools & Development",
    description: "Modern workflows for version control, API testing, and bundling.",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vite", "npm"],
  },
  {
    category: "Software Engineering",
    description: "Core engineering principles for maintainable, scalable systems.",
    skills: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Clean Code",
      "Debugging",
      "Software Architecture Fundamentals",
      "API Development",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-gray-200/80 bg-[#FAFAF8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
            Technical Stack
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Technologies &amp;{" "}
            <span className="font-serif-display font-normal italic text-blue-600">
              Engineering Skills
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            A focused set of languages, frameworks, and engineering practices I
            use to build reliable full-stack applications.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-blue-300 hover:shadow-md"
            >
              <h3 className="text-lg font-bold text-gray-900">
                {group.category}
              </h3>
              <p className="mt-1.5 text-sm text-gray-500">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-gray-200 bg-[#FAFAF8] px-3 py-1.5 text-xs font-semibold text-gray-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
