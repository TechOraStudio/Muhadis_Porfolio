import { useEffect, useRef } from "react";
import gsap from "gsap";
import portraitImage from "../assets/Muhammad Muhadis.png";

const TECH_HIGHLIGHTS = ["Python", "Django", "React.js", "Laravel", "REST APIs"];

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-portrait", {
        scale: 0.96,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAFAF8] pt-24 pb-16 sm:pt-36 sm:pb-28"
    >
      {/* Subtle editorial dot-grid */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Soft blue ambient accent */}
      <div className="pointer-events-none absolute -top-24 right-[-6rem] h-[420px] w-[420px] rounded-full bg-[#635bff]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            {/* Availability Badge */}
            <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Available for Custom Software &amp; Web Projects
            </div>

            {/* Personal Introduction */}
            <p className="hero-stagger font-mono-code text-xs font-medium uppercase tracking-widest text-blue-600 sm:text-sm">
              Muhammad Muhadis — Software Engineer
            </p>

            {/* Expressive Headline */}
            <h1 className="hero-stagger mt-4 max-w-4xl text-[2.35rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-gray-900 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
              Your next big idea deserves more than just a website.{" "}
              <span className="font-serif-display font-normal italic text-blue-600">
                It deserves a powerful digital experience.
              </span>
            </h1>

            {/* Description */}
            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
              I&apos;m Muhammad Muhadis, a Software Engineer focused on building
              custom software, business management systems, and modern web
              applications. I turn ideas into functional digital products using
              Python, Django, React, and Laravel — with a focus on usability,
              performance, and real business needs.
            </p>

            {/* CTAs */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Let&apos;s Build Your Project
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Explore My Work
              </a>
            </div>

            {/* Tech Highlights & Socials */}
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
                  aria-label="Muhammad Muhadis on GitHub"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-blue-300 hover:text-blue-600"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://linkedin.com/in/techOrastudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Muhammad Muhadis on LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-blue-300 hover:text-blue-600"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Art-Directed Portrait */}
          <div className="hero-portrait lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:ml-auto">
              {/* Subtle offset frame */}
              <div className="absolute -inset-3 rounded-3xl border border-blue-200/70 bg-blue-50/40 -rotate-2" />

              <div className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-xl shadow-gray-900/5">
                <div className="relative overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={portraitImage}
                    alt="Muhammad Muhadis — Software Engineer"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent" />

                  {/* Bottom Caption inside frame */}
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
  );
}
