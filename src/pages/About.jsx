import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";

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
  useEffect(() => {
    document.title = "About | Muhammad Muhadis — Software Engineer";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="About Me"
        title="Engineering Software With"
        italicAccent="Clarity & Purpose"
        description="Software Engineer focused on building custom software, business management systems, and modern web applications."
      />

      <section className="border-t border-zinc-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 text-base leading-relaxed text-gray-600 sm:text-lg lg:col-span-7">
              <h2 className="text-2xl font-bold text-gray-900">
                Background &amp; Development Philosophy
              </h2>
              <p>
                I&apos;m Muhammad Muhadis, a Software Engineer passionate about
                developing practical digital solutions that solve real-world
                problems.
              </p>
              <p>
                My interests include software development, backend engineering,
                full-stack applications, and building structured systems that
                help businesses operate more effectively.
              </p>
              <p>
                I enjoy understanding how applications work behind the scenes,
                designing clean database schemas and APIs, and continuously
                improving my technical abilities across Python, Django, React,
                and Laravel.
              </p>

              <div className="pt-4">
                <h3 className="text-lg font-bold text-gray-900">
                  Organizational Involvement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                  At <strong>IUB DoIT — CAIPSD</strong>, I have served as Chief
                  of Staff, Application Team Member, and Council Member—working
                  on application-related activities, team coordination,
                  administrative responsibilities, and trainee data management.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-gray-900">
                  Education &amp; Academic Background
                </h2>
                <div className="mt-6 space-y-4">
                  {EDUCATION.map((item) => (
                    <div
                      key={item.degree}
                      className="rounded-xl border border-gray-200 bg-white p-4"
                    >
                      <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                        {item.type}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-gray-900">
                        {item.degree}
                      </h3>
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

      <CTASection />
    </>
  );
}
