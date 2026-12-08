import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import portraitImage from "../assets/Muhammad Muhadis.png";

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
        eyebrow="A bit about me"
        title="Engineering software with"
        italicAccent="clarity & purpose"
        description="Software Engineer focused on building custom software, business management systems, and modern web applications."
      />
      <section className="page-content">
        <div className="page-inner about-page-layout">
          <div className="about-page-photo">
            <img src={portraitImage} alt="Portrait of Muhammad Muhadis" />
            <p>
              <span>Bahawalpur, Pakistan</span>
              <span>Software Engineer</span>
            </p>
          </div>
          <div className="about-page-copy">
            <h2>Make the complex feel clear. Make the useful feel considered.</h2>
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

            <div className="about-page-subhead">
              <h3>Organizational involvement</h3>
              <p>
                At <strong>IUB DoIT — CAIPSD</strong>, I have served as Chief of
                Staff, Application Team Member, and Council Member—working on
                application-related activities, team coordination,
                administrative responsibilities, and trainee data management.
              </p>
            </div>

            <div className="about-page-subhead">
              <h3>Education &amp; academic background</h3>
              <div className="education-list">
                {EDUCATION.map((item) => (
                  <article key={item.degree} className="education-item">
                    <span>{item.type}</span>
                    <div>
                      <h4>{item.degree}</h4>
                      <p>{item.institution}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
