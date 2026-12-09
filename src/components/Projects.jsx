import { useState, useEffect } from "react";
import taskFlowImage from "../assets/task-flow.png";
import ecommerceImage from "../assets/e-commerce.png";
import skyPulseImage from "../assets/skypulse.png";
import developerPortfolioImage from "../assets/developer-portfolio.png";

const PROJECTS = [
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "Full-Stack Web Application · Personal Project",
    status: "Active / In Progress",
    shortIntro:
      "A project management application built with a React frontend and a Django REST Framework backend to manage projects, client information, and progress tracking.",
    problem:
      "Small teams and independent developers need a clean, structured way to track project details, client information, and task progress without bloated enterprise tools.",
    objective:
      "Design and build a decoupled full-stack application with a responsive React interface communicating with a structured Django REST API.",
    role: "Full-Stack Developer (Frontend UI, REST API integration, Backend models)",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "React Router",
      "Lucide React",
      "Python",
      "Django",
      "Django REST Framework",
      "SQLite",
    ],
    features: [
      "Project and client information management",
      "Project status and progress tracking",
      "API-based frontend/backend communication via Axios",
      "Clean, responsive dashboard interface",
    ],
    image: taskFlowImage,
    live: "https://techorastudio.github.io/saasproject/",
    github: "https://github.com/TechOraStudio/saasproject",
  },
  {
    id: "school-management",
    title: "School Management System",
    category: "Custom Management System · In Development",
    status: "In Development",
    shortIntro:
      "A role-based school administration platform built with Laravel, MySQL, and AdminLTE featuring authentication, user/role management, and profile approval workflows.",
    problem:
      "Educational institutions need centralized role-based access control to manage administrators, teachers, students, and profile verification requests securely.",
    objective:
      "Build a structured Laravel application with role permissions, authentication, and an administrative approval workflow.",
    role: "Backend & Full-Stack Developer",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Breeze",
      "Bootstrap",
      "AdminLTE",
    ],
    features: [
      "Implemented: User management, role management, and authentication",
      "Implemented: Admin dashboard and profile link request/approval workflow",
      "Planned: Extended student and teacher management modules",
    ],
    image: null,
    live: "",
    github: "",
  },
  {
    id: "community-blog",
    title: "CommunityBlog",
    category: "Web Platform · Personal Project",
    status: "Live",
    shortIntro:
      "A live Python/Django-powered community blogging platform hosted on PythonAnywhere for publishing and reading articles.",
    problem:
      "Provide a clean, accessible publishing platform where writers and readers can share and browse community posts.",
    objective:
      "Deploy a functional, database-driven blogging web application in a live production environment.",
    role: "Full-Stack Developer",
    technologies: ["Python", "Django", "HTML5", "CSS3", "PythonAnywhere"],
    features: [
      "Live web deployment on PythonAnywhere",
      "Structured article publishing and browsing",
      "Server-rendered templates with clean layout",
    ],
    image: null,
    live: "https://techorastudio.pythonanywhere.com/",
    github: "",
  },
  {
    id: "skypulse",
    title: "SkyPulse",
    category: "API Application · Personal Project",
    status: "In Progress",
    shortIntro:
      "A JavaScript-based weather application that fetches and displays current weather conditions and forecasts through a clean, responsive interface.",
    problem:
      "Deliver real-time weather data in a fast, uncluttered interface that works smoothly across desktop and mobile screens.",
    objective:
      "Practice asynchronous JavaScript API consumption, error handling, and responsive UI design.",
    role: "Frontend Developer",
    technologies: ["JavaScript", "REST API", "HTML5", "CSS3"],
    features: [
      "Real-time weather data fetching via external API",
      "Clean, responsive forecast display",
      "Lightweight vanilla JavaScript implementation",
    ],
    image: skyPulseImage,
    live: "",
    github: "https://github.com/TechOraStudio",
  },
  {
    id: "ecommerce-analytics",
    title: "E-Commerce Sales Analytics",
    category: "Backend & Data System · Personal Project",
    status: "Completed",
    shortIntro:
      "A Python-based sales management and analytics system for handling products, customers, orders, and revenue data with MySQL database integration.",
    problem:
      "Track products, customer orders, and revenue figures reliably using structured object-oriented code and relational storage.",
    objective:
      "Build a modular Python backend application integrated with MySQL for structured data management.",
    role: "Backend Developer",
    technologies: ["Python", "OOP", "MySQL", "PyMySQL"],
    features: [
      "Object-oriented product, customer, and order models",
      "MySQL database integration via PyMySQL",
      "Revenue and sales data aggregation",
    ],
    image: ecommerceImage,
    live: "",
    github: "https://github.com/TechOraStudio",
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio",
    category: "Personal Brand · Active",
    status: "Active",
    shortIntro:
      "This client-focused software engineering portfolio designed to showcase real projects, technical capabilities, and a clear development process.",
    problem:
      "Present technical skills, real project case studies, and services in a trustworthy, conversion-focused format.",
    objective:
      "Create an editorial, high-performance React application deployed on GitHub Pages.",
    role: "Designer & Frontend Engineer",
    technologies: ["React", "Vite", "Tailwind CSS", "GSAP", "EmailJS"],
    features: [
      "Editorial light-theme design system",
      "Interactive project case studies and portfolio project gallery",
      "Working EmailJS project inquiry form",
    ],
    image: developerPortfolioImage,
    live: "https://techorastudio.github.io/Muhadis_Porfolio/",
    github: "https://github.com/TechOraStudio/Muhadis_Porfolio",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="work"
      className="border-t border-gray-200/80 bg-[#FAFAF8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
            Selected Work
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Projects &amp;{" "}
            <span className="font-serif-display font-normal italic text-blue-600">
              Case Studies
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            A selection of personal, academic, and demonstration projects
            showing how I approach problem-solving, architecture, and user
            experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-gray-900/5"
            >
              {/* Preview Image or Clean Architectural Placeholder */}
              <div className="relative h-60 w-full overflow-hidden border-b border-gray-100 bg-gray-100">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="bg-editorial-grid flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/60 p-6 text-center">
                    <span className="font-mono-code rounded-lg border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-600">
                      0{index + 1}
                    </span>
                    <p className="mt-3 text-lg font-bold text-gray-900">
                      {project.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {project.category}
                    </p>
                  </div>
                )}

                {/* Status Badge */}
                <span className="absolute right-4 top-4 rounded-full border border-gray-200/90 bg-white/95 px-3 py-1 text-xs font-semibold text-gray-800 shadow-sm backdrop-blur-sm">
                  {project.status}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-mono-code text-xs font-medium text-blue-600">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {project.shortIntro}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 6 && (
                      <span className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-500">
                        +{project.technologies.length - 6} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
                  >
                    Read Case Study <span aria-hidden="true">→</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-code text-xs font-semibold text-blue-600">
                  {selectedProject.category}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1 text-2xl font-bold text-gray-900"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100"
              >
                Close ✕
              </button>
            </div>

            {selectedProject.image && (
              <div className="mt-5 overflow-hidden rounded-xl border border-gray-200">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} screenshot`}
                  className="w-full object-cover"
                />
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-900">Problem</h4>
                <p className="mt-1">{selectedProject.problem}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Objective</h4>
                <p className="mt-1">{selectedProject.objective}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">My Role</h4>
                <p className="mt-1">{selectedProject.role}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Key Features &amp; Implementation
                </h4>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {selectedProject.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Technologies</h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-5">
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50"
                >
                  View Repository ↗
                </a>
              )}
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Open Live Demo ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
