import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import TechOraStudioSection from "../components/TechOraStudioSection";
import portraitImage from "../assets/Muhammad Muhadis.png";

const INTERESTS = [
  "Software Engineering",
  "Python & Django",
  "Backend Development",
  "Full-Stack Applications",
  "Graphic Design",
  "AI & Emerging Technologies",
];

const LEADERSHIP_ROLES = [
  "Chief of Staff",
  "Application Team Member",
  "Council Member",
];

export default function About() {
  useEffect(() => {
    document.title = "About | Muhammad Muhadis — Software Engineer";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="About Muhammad"
        title="Software Engineer"
        italicAccent="Python & Django · Full-Stack Developer"
        description="I build practical software, keep learning through real projects, and bring curiosity and collaboration to the work."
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
            <p className="mono-label section-label">Introduction</p>
            <h2>Building useful things with clarity and purpose.</h2>
            <p>
              I&apos;m Muhammad Muhadis, a Software Engineering student at The
              Islamia University of Bahawalpur, currently in my 5th semester.
              I&apos;m building my career as a Software Engineer through
              hands-on projects, technical learning, and university
              responsibilities.
            </p>
            <p>
              I&apos;m especially interested in application development,
              Python, Django and Django REST Framework, Laravel, React, and
              full-stack engineering. I enjoy exploring how software is
              structured, building web applications, and finding clear
              solutions to practical problems.
            </p>

            <div className="about-education-card">
              <span className="mono-label">Currently studying</span>
              <strong>BS Software Engineering</strong>
              <span>The Islamia University of Bahawalpur (IUB)</span>
              <span className="about-semester">5th Semester</span>
            </div>

            <div className="about-page-subhead">
              <h3>Areas I&apos;m drawn to</h3>
              <div className="about-interest-list">
                {INTERESTS.map((interest) => (
                  <span key={interest}>{interest}</span>
                ))}
              </div>
            </div>

            <div className="about-mission">
              <span className="mono-label">Personal mission</span>
              <p>
                Combine software development, creativity, leadership, and
                education to build useful digital products and meaningful
                opportunities for others.
              </p>
            </div>

            <div className="about-page-subhead">
              <h3>Learning through responsibility</h3>
              <p>
                Through IUB DoIT / CAPSIT, I have taken on distinct
                application-team, council, and Chief of Staff responsibilities.
                These experiences have helped me learn about technical
                collaboration, coordination, and organizational work.
              </p>
              <div className="journey-tags">
                {LEADERSHIP_ROLES.map((role) => (
                  <span key={role}>{role}</span>
                ))}
              </div>
              <Link to="/journey" className="text-link">
                Explore experience &amp; education{" "}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TechOraStudioSection compact />
      <CTASection />
    </>
  );
}
