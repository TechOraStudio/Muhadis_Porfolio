import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import portraitImage from "../assets/Muhammad Muhadis.png";
import { SERVICES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { CERTIFICATES } from "../data/certificates";
import { SKILL_GROUPS } from "../data/skills";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import CertificateCard from "../components/CertificateCard";
import CTASection from "../components/CTASection";

const TECH_HIGHLIGHTS = ["Python", "Django", "React.js", "Laravel", "REST APIs"];

export default function Home() {
  const heroRef = useRef(null);
  const [previewCert, setPreviewCert] = useState(null);
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(
    0,
    3
  );

  useEffect(() => {
    document.title = "Muhammad Muhadis | Software Engineer & Full-Stack Developer";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".hero-portrait-reveal", {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!previewCert) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewCert]);

  return (
    <>
      <section className="home-hero" ref={heroRef}>
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <p className="hero-availability hero-stagger">
              Available for custom software &amp; web projects
            </p>
            <p className="hero-kicker mono-label hero-stagger">
              Muhammad Muhadis — Software Engineer
            </p>
            <h1 className="hero-stagger">
              I make useful things for the real world.
              <span className="serif-accent">Built with purpose.</span>
            </h1>
            <p className="hero-intro hero-stagger">
              I turn complicated workflows into clear, reliable digital
              products—from business systems and backend APIs to thoughtful web
              experiences.
            </p>
            <div className="hero-actions hero-stagger">
              <Link to="/contact" className="button-primary">
                Let&apos;s build something <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/projects" className="button-secondary">
                Explore selected work
              </Link>
            </div>
          </div>

          <div className="hero-portrait-wrap hero-portrait-reveal">
            <div className="hero-portrait">
              <img
                src={portraitImage}
                alt="Portrait of Muhammad Muhadis, Software Engineer"
                fetchPriority="high"
              />
              <div className="portrait-caption">
                <div>
                  <strong>Muhammad Muhadis</strong>
                  <span>Custom software &amp; web applications</span>
                </div>
                <span className="portrait-index">01 / SWE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-meta">
          <div className="hero-tech">
            <span className="mono-label">In the toolkit</span>
            {TECH_HIGHLIGHTS.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/TechOraStudio"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/techOrastudio"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <section className="folio-section section-paper">
        <div className="section-topline">
          <div>
            <p className="mono-label section-label">How I can help</p>
            <h2>Good software starts with the right question.</h2>
          </div>
          <Link to="/services" className="text-link">
            All services <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="services-preview-grid">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} compact />
          ))}
        </div>
      </section>

      <section className="folio-section section-deep">
        <div className="section-topline">
          <div>
            <p className="mono-label section-label">Selected work / 2024—26</p>
            <h2>Real projects. Real problems.</h2>
          </div>
          <Link to="/projects" className="text-link">
            View all work <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="project-showcase">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="folio-section section-paper">
        <div className="about-preview">
          <div className="about-note">
            <p className="mono-label">A little about me</p>
            <h2>Software is most useful when it feels simple.</h2>
            <p>
              I&apos;m Muhammad, a Software Engineer who likes untangling
              real-world problems and shaping them into maintainable,
              human-friendly products.
            </p>
            <Link to="/about" className="text-link">
              Get to know me <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="skills-note">
            <p className="mono-label section-label">A considered toolkit</p>
            <h2>From the data model to the details on screen.</h2>
            <div className="skills-preview-list">
              {SKILL_GROUPS.slice(0, 3).map((group) => (
                <div key={group.category}>
                  <h3>{group.category}</h3>
                  {group.skills.slice(0, 4).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              ))}
            </div>
            <Link to="/skills" className="text-link" style={{ marginTop: "1.5rem" }}>
              Explore technical skills <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="folio-section section-paper" style={{ paddingTop: 0 }}>
        <div className="home-lower-grid">
          <div>
            <p className="mono-label section-label">The journey so far</p>
            <h2>Learning by building, contributing, and staying curious.</h2>
            <ul className="journey-preview-list">
              <li>
                <strong>IUB DoIT — CAIPSD:</strong> Chief of Staff, Application
                Team Member &amp; Council Member
              </li>
              <li>
                <strong>Syntecxhub:</strong> Python Programming Virtual Training
                &amp; Internship (Remote)
              </li>
              <li>
                <strong>BS Software Engineering:</strong> The Islamia
                University of Bahawalpur (IUB)
              </li>
            </ul>
            <Link
              to="/journey"
              className="text-link"
              style={{ marginTop: "1.4rem" }}
            >
              Follow my journey <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="creative-preview">
            <p className="mono-label section-label">Beyond the code</p>
            <h2>Visual thinking, with a different set of tools.</h2>
            <p>
              I also work across graphic design and visual communication:
              identity, social content, posters, and thumbnails.
            </p>
            <div className="creative-preview-tags">
              {[
                "Social media",
                "Branding",
                "Logo design",
                "Posters",
                "YouTube thumbnails",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <Link to="/creative-work" className="text-link">
              See creative work <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="folio-section section-paper" style={{ paddingTop: 0 }}>
        <div className="section-topline">
          <div>
            <p className="mono-label section-label">Learning in public</p>
            <h2>Training, practice &amp; participation.</h2>
          </div>
          <Link to="/certificates" className="text-link">
            View credentials <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="certificate-grid">
          {CERTIFICATES.slice(0, 3).map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onPreview={setPreviewCert}
            />
          ))}
        </div>
      </section>

      <CTASection />

      {previewCert && (
        <div
          className="folio-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.title} certificate preview`}
          onClick={() => setPreviewCert(null)}
        >
          <div className="folio-modal" onClick={(event) => event.stopPropagation()}>
            <div className="folio-modal-head">
              <div>
                <h3>{previewCert.title}</h3>
                <p>
                  {previewCert.issuer} · {previewCert.year}
                </p>
              </div>
              <button type="button" onClick={() => setPreviewCert(null)}>
                Close ✕
              </button>
            </div>
            <img src={previewCert.image} alt={previewCert.title} />
          </div>
        </div>
      )}
    </>
  );
}
