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

      <section className="page-content">
        <div className="journey-timeline">
          {JOURNEY_ITEMS.map((item) => (
            <article key={item.role} className="journey-item">
              <div className="journey-item-header">
                <span>{item.category}</span>
                <span>{item.organization}</span>
              </div>

              <h2>{item.role}</h2>
              <p>{item.description}</p>

              <div className="journey-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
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
