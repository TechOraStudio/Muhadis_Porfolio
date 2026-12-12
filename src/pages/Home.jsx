import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import portraitImage from "../assets/Muhammad Muhadis.png";
import { SERVICES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { SKILL_GROUPS } from "../data/skills";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import MDOrb from "../components/MDOrb";
import TechOraStudioSection from "../components/TechOraStudioSection";

const TECH_HIGHLIGHTS = ["Python", "Django", "React.js", "Laravel", "REST APIs"];

export default function Home() {
  const heroRef = useRef(null);
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(
    0,
    3
  );
  const featuredServices = SERVICES.slice(0, 3);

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

  return (
    <>
      <section className="home-hero" ref={heroRef}>
        <MDOrb className="md-orb-home" />
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <h1 className="hero-stagger">Muhammad Muhadis</h1>
            <p className="hero-role hero-stagger">
              Software Engineer <span aria-hidden="true">·</span> Python &amp;
              Django <span aria-hidden="true">·</span> Full-Stack Developer
            </p>
            <p className="hero-intro hero-stagger">
              I make useful things for the real world, turning complicated
              workflows into clear, reliable digital products—from business
              systems and backend APIs to thoughtful web experiences.
            </p>
            <p className="hero-availability hero-stagger">
              Available for custom software &amp; web projects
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
                  <strong>Thoughtful software, built with purpose</strong>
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
            <p className="mono-label section-label">Featured services</p>
            <h2>
              Let&apos;s make your next idea{" "}
              <span className="serif-accent">work beautifully.</span>
            </h2>
            <p className="services-intro">
              From custom software and web apps to reliable APIs and management
              tools, I turn practical ideas into digital products.
            </p>
          </div>
          <Link to="/services" className="text-link">
            All services <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="services-preview-grid">
          {featuredServices.map((service) => (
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
              human-friendly products. I&apos;m currently in my 5th semester
              of BS Software Engineering at IUB.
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

      <TechOraStudioSection />

      <section className="folio-section section-paper" style={{ paddingTop: 0 }}>
        <div className="home-lower-grid">
          <div>
            <p className="mono-label section-label">The journey so far</p>
            <h2>Learning by building, contributing, and staying curious.</h2>
            <ul className="journey-preview-list">
              <li>
                <strong>IUB DoIT / CAPSIT:</strong> Chief of Staff, Application
                Team Member &amp; Council Member
              </li>
              <li>
                <strong>Campus internships:</strong> Baghdad-ul-Jadeed and
                Abbasia / Old Campus
              </li>
              <li>
                <strong>Python programs:</strong> Promoters International and
                Syntecxhub (remote)
              </li>
            </ul>
            <Link
              to="/journey"
              className="text-link"
              style={{ marginTop: "1.4rem" }}
            >
              View experience &amp; education <span aria-hidden="true">↗</span>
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

      <CTASection />
    </>
  );
}
