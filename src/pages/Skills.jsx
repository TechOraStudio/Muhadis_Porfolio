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

      <section className="page-content">
        <div className="page-inner">
          <div className="skill-matrix">
            {SKILL_GROUPS.map((group) => (
              <article key={group.category} className="skill-group">
                <h2>{group.category}</h2>
                <p>{group.description}</p>
                <div className="skill-chips">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
