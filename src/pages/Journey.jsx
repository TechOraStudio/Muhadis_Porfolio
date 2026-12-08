import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";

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
    category: "Education",
    role: "BS Software Engineering",
    organization: "The Islamia University of Bahawalpur (IUB)",
    description:
      "Undergraduate studies in software engineering, data structures, object-oriented programming, databases, and software architecture.",
    tags: ["Software Engineering", "OOP", "DSA", "Databases"],
  },
  {
    category: "Learning & Development",
    role: "Full-Stack & Software Engineering Progression",
    organization: "Independent Projects & Practice",
    description:
      "Continuous hands-on progression across frontend development (HTML, CSS, JavaScript, React), backend engineering (Python, Django, REST APIs, Laravel), and full-stack application delivery.",
    tags: ["React", "Django", "Laravel", "REST APIs"],
  },
];

export default function Journey() {
  useEffect(() => {
    document.title = "Journey | Muhammad Muhadis — Software Engineer";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Experience & Journey"
        title="Professional"
        italicAccent="Journey & Milestones"
        description="A transparent timeline distinguishing organizational responsibilities, virtual internship training, formal education, and independent learning."
      />

      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 space-y-6">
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

              <h2 className="mt-2 text-xl font-bold text-gray-900">
                {item.role}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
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
      </section>

      <CTASection />
    </>
  );
}
