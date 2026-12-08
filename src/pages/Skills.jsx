import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { SKILL_GROUPS } from "../data/skills";

export default function Skills() {
  useEffect(() => {
    document.title = "Skills | Muhammad Muhadis — Software Engineer";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Technical Stack"
        title="Technologies &"
        italicAccent="Engineering Skills"
        description="A focused set of languages, frameworks, databases, and software engineering fundamentals I use to build reliable applications."
      />

      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <h2 className="text-lg font-bold text-gray-900">
                  {group.category}
                </h2>
                <p className="mt-1.5 text-sm text-gray-500">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800"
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

      <CTASection />
    </>
  );
}
