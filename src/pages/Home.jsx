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

  useEffect(() => {
    document.title = "Muhammad Muhadis | Software Engineer & Full-Stack Developer";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".hero-portrait", {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* 1. Hero Section */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#FAFAF8] pt-24 pb-16 sm:pt-36 sm:pb-24"
      >
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -top-24 right-[-6rem] h-[420px] w-[420px] rounded-full bg-[#635bff]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Available for Custom Software &amp; Web Projects
              </div>

              <p className="hero-stagger font-mono-code text-xs font-medium uppercase tracking-widest text-blue-600 sm:text-sm">
                Muhammad Muhadis — Software Engineer
              </p>

              <h1 className="hero-stagger mt-4 max-w-4xl text-[2.35rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-gray-900 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
                Your next big idea deserves more than just a website.{" "}
                <span className="font-serif-display font-normal italic text-blue-600">
                  It deserves a powerful digital experience.
                </span>
              </h1>

              <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
                I build practical digital solutions that help businesses turn
                their ideas into reality—specializing in Python, Django, React,
                and Laravel.
              </p>

              <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
                >
                  Let&apos;s Build Your Project <span aria-hidden="true">→</span>
                </Link>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50"
                >
                  Explore My Work
                </Link>
              </div>

              <div className="hero-stagger mt-10 flex flex-col gap-5 border-t border-gray-200/80 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Core Stack:
                  </span>
                  {TECH_HIGHLIGHTS.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/TechOraStudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://linkedin.com/in/techOrastudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Portrait */}
            <div className="hero-portrait lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:ml-auto">
                <div className="absolute -inset-3 -rotate-2 rounded-3xl border border-blue-200/70 bg-blue-50/40" />
                <div className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-xl shadow-gray-900/5">
                  <div className="relative overflow-hidden rounded-2xl bg-gray-100">
                    <img
                      src={portraitImage}
                      alt="Muhammad Muhadis — Software Engineer"
                      className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/20 bg-white/90 px-4 py-3 backdrop-blur-md">
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          Muhammad Muhadis
                        </p>
                        <p className="text-xs font-medium text-gray-600">
                          Custom Software &amp; Web Applications
                        </p>
                      </div>
                      <span className="rounded-lg bg-blue-600 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-white">
                        SWE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Preview */}
      <section className="border-t border-zinc-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                Services
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
                What I Can Build For You
              </h2>
            </div>
            <Link
              to="/services"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Explore All Services →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selected Projects Preview */}
      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Projects →
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. About & Skills Preview */}
      <section className="border-t border-zinc-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* About Preview */}
            <div className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-7 lg:col-span-5 sm:p-8">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                About Me
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                Software Engineering &amp; Problem Solving
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                I&apos;m Muhammad Muhadis, a Software Engineer focused on
                building practical digital solutions—from backend APIs and
                management systems to clean, responsive web applications.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                More About Me →
              </Link>
            </div>

            {/* Skills Preview */}
            <div className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-7 lg:col-span-7 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                    Technical Stack
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    Core Technologies
                  </h2>
                </div>
                <Link
                  to="/skills"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Explore My Skills →
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {SKILL_GROUPS.slice(0, 3).map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <h3 className="text-sm font-bold text-gray-900">
                      {group.category}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Journey & Creative Work Preview */}
      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Professional Journey
                </p>
                <Link
                  to="/journey"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View Full Journey →
                </Link>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                Education, Training &amp; Involvement
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-gray-600">
                <li className="rounded-xl border border-gray-100 bg-[#FAFAF8] p-3.5">
                  <strong className="text-gray-900">IUB DoIT — CAIPSD:</strong>{" "}
                  Chief of Staff, Application Team Member &amp; Council Member
                </li>
                <li className="rounded-xl border border-gray-100 bg-[#FAFAF8] p-3.5">
                  <strong className="text-gray-900">Syntecxhub:</strong> Python
                  Programming Virtual Training &amp; Internship (Remote)
                </li>
                <li className="rounded-xl border border-gray-100 bg-[#FAFAF8] p-3.5">
                  <strong className="text-gray-900">
                    BS Software Engineering:
                  </strong>{" "}
                  The Islamia University of Bahawalpur (IUB)
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Creative Work
                </p>
                <Link
                  to="/creative-work"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Explore Creative Work →
                </Link>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                Graphic Design &amp; Visuals
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Separate from software engineering, I also design social media
                graphics, branding assets, logos, posters, and thumbnails.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Social Media Designs",
                  "Branding",
                  "Logo Design",
                  "Posters",
                  "YouTube Thumbnails",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-gray-200 bg-[#FAFAF8] px-3 py-1.5 text-xs font-medium text-gray-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Certificates Preview */}
      <section className="border-t border-zinc-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
                Certificates
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
                Verified Training &amp; Credentials
              </h2>
            </div>
            <Link
              to="/certificates"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Certificates →
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {CERTIFICATES.slice(0, 3).map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onPreview={setPreviewCert}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Preview */}
      <CTASection />

      {/* Certificate Lightbox */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-gray-500">
                  {previewCert.issuer} · {previewCert.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
              >
                Close ✕
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="max-h-[75vh] w-full rounded-xl bg-gray-50 object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
