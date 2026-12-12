import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { EDUCATION } from "../data/education";
import { EXPERIENCES } from "../data/experience";

export default function Journey() {
  useEffect(() => {
    document.title = "Experience & Education | Muhammad Muhadis — Software Engineer";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Experience & Education"
        title="Learning by building,"
        italicAccent="contributing, and growing"
        description="A clear view of university leadership, separate campus internships, remote Python programs, and my education."
      />

      <section className="page-content">
        <div className="page-inner journey-page">
          <section className="journey-section">
            <div className="journey-section-heading">
              <p className="mono-label section-label">Experience / 01</p>
              <h2>Experience &amp; leadership</h2>
              <p>
                Campus responsibilities and internships are shown as separate
                experiences. Dates appear only when confirmed.
              </p>
            </div>

            <div className="journey-timeline">
              {EXPERIENCES.map((item) => (
                <article key={item.id} className="journey-item reveal-up">
                  <div className="journey-item-header">
                    <span>{item.category}</span>
                    <span>{item.organization}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                  <div className="experience-meta">
                    <span>{item.location}</span>
                    {item.date && <span>{item.date}</span>}
                    {item.duration && <span>{item.duration}</span>}
                  </div>
                  <div className="journey-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="journey-section education-section">
            <div className="journey-section-heading">
              <p className="mono-label section-label">Education / 02</p>
              <h2>Academic journey</h2>
              <p>
                From foundational science studies to Software Engineering at
                IUB.
              </p>
            </div>

            <div className="education-timeline">
              {EDUCATION.map((item, index) => (
                <article key={item.degree} className="education-timeline-item">
                  <span className="education-timeline-index">
                    0{index + 1}
                  </span>
                  <div>
                    <span className="mono-label section-label">{item.type}</span>
                    <h3>{item.degree}</h3>
                    <p>{item.institution}</p>
                    <span className="education-timeline-detail">
                      {item.detail}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <CTASection />
    </>
  );
}
