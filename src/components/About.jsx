const EDUCATION = [
  {
    degree: "BS Software Engineering",
    institution: "The Islamia University of Bahawalpur (IUB)",
    type: "Undergraduate Degree",
  },
  {
    degree: "Intermediate (ICS)",
    institution: "Punjab College Zahir Peer",
    type: "Higher Secondary",
  },
  {
    degree: "Matriculation (Science)",
    institution: "Alhayan Science School Zahir Peer",
    type: "Secondary",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-gray-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
              About Me
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Engineering Software With{" "}
              <span className="font-serif-display font-normal italic text-blue-600">
                Clarity &amp; Purpose
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600 sm:text-lg">
              <p>
                I&apos;m Muhammad Muhadis, a Software Engineer passionate about
                developing practical digital solutions that solve real-world
                problems.
              </p>
              <p>
                My focus spans backend engineering, full-stack web
                applications, and custom business management systems. I enjoy
                understanding how applications work behind the scenes,
                designing structured solutions, and writing clean, maintainable
                code.
              </p>
              <p>
                Whether working on a REST API in Django, an administrative
                platform in Laravel, or an interactive frontend in React, I
                prioritize usability, reliability, and alignment with real
                business goals.
              </p>
            </div>
          </div>

          {/* Right Column — Education */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900">
                Education &amp; Academic Background
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Foundational studies in software engineering and computer
                science.
              </p>

              <div className="mt-6 space-y-5">
                {EDUCATION.map((item) => (
                  <div
                    key={item.degree}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                      {item.type}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-gray-900">
                      {item.degree}
                    </h4>
                    <p className="mt-0.5 text-sm text-gray-600">
                      {item.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
