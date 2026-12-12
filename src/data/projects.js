import taskFlowImage from "../assets/task-flow.png";
import devLogImage from "../assets/devlog-dashboard-showcase.png";
import foodNestImage from "../assets/foodnest-showcase.png";
import interiorityLibertyImage from "../assets/interiority-liberty-showcase.png";
import techoraStudioImage from "../assets/techora-studio-showcase.png";
import skyPulseImage from "../assets/skypulse.png";
import developerPortfolioImage from "../assets/elite-talent-recruiter-hero.png";
import schoolManagementImage from "../assets/School management.jpeg";
import communityBlogImage from "../assets/comunity blog.jpeg";
import { TECHORA_STUDIO } from "./techoraStudio";

export const PROJECTS = [
  {
    slug: "taskflow",
    title: "TaskFlow",
    category: "Full-Stack Web Application",
    projectType: "Personal Project",
    status: "Active / In Progress",
    featured: true,
    shortIntro:
      "A project management application built with a React frontend and a Django REST Framework backend to manage projects, client information, and progress tracking.",
    problem:
      "Small teams and independent developers need a clean, structured way to track project details, client information, and task progress without bloated enterprise tools.",
    objective:
      "Design and build a decoupled full-stack application with a responsive React interface communicating with a structured Django REST API.",
    solution:
      "Implemented a React + Vite + Tailwind CSS frontend consuming a Django REST Framework API backed by SQLite, with Axios for HTTP communication and React Router for navigation.",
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
    implementationDetails:
      "The frontend is deployed on GitHub Pages using Vite, while the backend exposes RESTful endpoints via Django REST Framework.",
    image: taskFlowImage,
    live: "https://techorastudio.github.io/saasproject/",
    github: "https://github.com/TechOraStudio/saasproject",
  },
  {
    slug: "school-management",
    title: "School Management System",
    category: "Custom Management System",
    projectType: "Personal / Academic Project",
    status: "In Development",
    featured: true,
    shortIntro:
      "A role-based school administration platform built with Laravel, MySQL, and AdminLTE featuring authentication, user/role management, and profile approval workflows.",
    problem:
      "Educational institutions need centralized role-based access control to manage administrators, teachers, students, and profile verification requests securely.",
    objective:
      "Build a structured Laravel application with role permissions, authentication, and an administrative approval workflow.",
    solution:
      "Built on Laravel with Laravel Breeze for authentication, MySQL for relational storage, and Bootstrap/AdminLTE for the administrative interface.",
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
    implementationDetails:
      "Core authentication, role management, and profile link approval workflows are implemented; student and teacher management modules are currently planned.",
    image: schoolManagementImage,
    live: "",
    github: "https://github.com/TechOraStudio/School_management",
  },
  {
    slug: "community-blog",
    title: "CommunityBlog",
    category: "Web Platform",
    projectType: "Personal Project",
    status: "Live",
    featured: true,
    shortIntro:
      "A live Python/Django-powered community blogging platform hosted on PythonAnywhere for publishing and reading articles.",
    problem:
      "Provide a clean, accessible publishing platform where writers and readers can share and browse community posts.",
    objective:
      "Deploy a functional, database-driven blogging web application in a live production environment.",
    solution:
      "Built with Python and Django using server-rendered templates and deployed to PythonAnywhere.",
    role: "Full-Stack Developer",
    technologies: ["Python", "Django", "HTML5", "CSS3", "PythonAnywhere"],
    features: [
      "Live web deployment on PythonAnywhere",
      "Structured article publishing and browsing",
      "Server-rendered templates with clean layout",
    ],
    implementationDetails:
      "Hosted live on PythonAnywhere, demonstrating end-to-end Django deployment.",
    image: communityBlogImage,
    live: "https://techorastudio.pythonanywhere.com/",
    github: "",
  },
  {
    slug: "skypulse",
    title: "SkyPulse",
    category: "API Application",
    projectType: "Personal Project",
    status: "In Progress",
    featured: false,
    shortIntro:
      "A JavaScript-based weather application that fetches and displays current weather conditions and forecasts through a clean, responsive interface.",
    problem:
      "Deliver real-time weather data in a fast, uncluttered interface that works smoothly across desktop and mobile screens.",
    objective:
      "Practice asynchronous JavaScript API consumption, error handling, and responsive UI design.",
    solution:
      "Built with vanilla JavaScript, HTML5, and CSS3, integrating an external weather API.",
    role: "Frontend Developer",
    technologies: ["JavaScript", "REST API", "HTML5", "CSS3"],
    features: [
      "Real-time weather data fetching via external API",
      "Clean, responsive forecast display",
      "Lightweight vanilla JavaScript implementation",
    ],
    implementationDetails:
      "Uses fetch-based asynchronous requests to retrieve and render weather data dynamically.",
    image: skyPulseImage,
    live: "",
    github: "https://github.com/TechOraStudio",
  },
  {
    slug: "ecommerce-analytics",
    title: "DevLog Developer Dashboard",
    category: "Developer Dashboard",
    projectType: "Personal Project",
    status: "Live",
    featured: false,
    shortIntro:
      "A personal coding journal and productivity dashboard for organizing notes, code snippets, and learning progress.",
    problem:
      "Developers need a simple workspace for capturing code snippets, notes, and progress during their learning journey.",
    objective:
      "Create a clean dashboard for organizing topic-based coding notes and reviewing progress.",
    solution:
      "A React and Vite dashboard with a personal coding journal, note categories, search, snippets, and progress stats.",
    role: "Frontend Developer",
    technologies: ["React", "Vite"],
    features: [
      "Personal coding journal with React, Python, Backend, and Tools categories",
      "Search and filter notes by category",
      "Save code snippets and open full notes",
      "Dashboard statistics for notes, snippets, and topics",
      "Notes saved locally in the personal workspace",
    ],
    implementationDetails:
      "The live dashboard is deployed on Vercel and organizes coding notes, snippets, and learning activity in a personal workspace.",
    image: devLogImage,
    live: "https://devlog-jet.vercel.app/",
    github: "",
  },
  {
    slug: "foodnest",
    title: "FoodNest",
    category: "Food Ordering Website",
    projectType: "Web Application",
    status: "Live",
    featured: false,
    shortIntro:
      "A food storefront for exploring dishes, browsing menu categories, and building a meal order.",
    problem:
      "Give visitors a welcoming way to discover dishes, compare menu options, and find their next meal.",
    objective:
      "Create a polished restaurant storefront with clear menu discovery and a simple shopping experience.",
    solution:
      "A restaurant website with category-based menu browsing, dish search, favourites, and a shopping bag interface.",
    role: "",
    technologies: [],
    features: [
      "Browse dishes across menu categories",
      "Search and filter food options",
      "Favourite dishes and add items to a shopping bag",
      "Restaurant story and contact sections",
    ],
    implementationDetails:
      "The live FoodNest storefront is deployed on Vercel and presents the menu, dish discovery, and shopping bag experience.",
    image: foodNestImage,
    live: "https://food-nest-livid.vercel.app/",
    github: "",
  },
  {
    slug: "interiority-liberty",
    title: "Interiority Liberty",
    category: "Interior Design Website",
    projectType: "Web Project",
    status: "Live",
    featured: false,
    shortIntro:
      "An interior design website presenting residential spaces, architectural work, and bespoke design services.",
    problem:
      "Help a design studio present its interior work and services through a polished, easy-to-explore website.",
    objective:
      "Create a refined digital showcase for interior projects, studio services, and consultation inquiries.",
    solution:
      "A portfolio-style website with interior design imagery, service and project sections, and consultation contact actions.",
    role: "",
    technologies: [],
    features: [
      "Showcase residential and architectural design projects",
      "Explore interior design services and studio information",
      "Browse portfolio and journal sections",
      "Consultation and contact calls to action",
    ],
    implementationDetails:
      "The live interior design website is deployed on GitHub Pages and presents the studio's design work and services.",
    image: interiorityLibertyImage,
    live: "https://techorastudio.github.io/Interiority-liberty-website/",
    github: "",
  },
  {
    slug: "developer-portfolio",
    title: "Recruiter Portfolio Website",
    category: "Recruiter Portfolio",
    projectType: "Web Project",
    status: "Live",
    featured: false,
    shortIntro:
      "A recruiter-focused website for Mohsin M. presenting talent-sourcing services, case studies, reviews, and ways to get in touch.",
    problem:
      "Present recruitment support and professional experience clearly for hiring teams and job seekers.",
    objective:
      "Give visitors a clear overview of recruitment services and a direct way to book a call.",
    solution:
      "A recruiter portfolio with service navigation, case studies, reviews, availability details, and contact actions.",
    role: "Designer & Frontend Engineer",
    technologies: [],
    features: [
      "Full-cycle recruiting, reverse recruiting, and sourcing expertise presentation",
      "Case study and review sections",
      "Availability and response-time details",
      "Hiring-team and job-seeker calls to action",
      "Direct booking and contact actions",
    ],
    implementationDetails:
      "The live page presents recruiter services and professional information for Mohsin M.",
    image: developerPortfolioImage,
    live: "https://mohsin-recruiter-portfolio.vercel.app/",
    github: "",
  },
  {
    slug: "techora-studio",
    title: TECHORA_STUDIO.name,
    category: "Planned Initiative",
    projectType: "Future Vision",
    status: TECHORA_STUDIO.status,
    featured: false,
    planned: true,
    shortIntro:
      "A long-term vision for a technology, learning, professional training, and career development platform.",
    problem:
      "The initiative aims to connect practical technology learning with real projects, internships, mentorship, and career opportunities.",
    objective: TECHORA_STUDIO.vision,
    solution:
      "A future platform bringing software development, creative disciplines, emerging technology, training, internships, and career development together.",
    role: "",
    technologies: [],
    features: TECHORA_STUDIO.objectives,
    implementationDetails:
      "TechOra Studio is currently an idea in planning. It is not presented as a launched business or an open training program.",
    image: techoraStudioImage,
    departments: TECHORA_STUDIO.departments,
    roadmap: TECHORA_STUDIO.roadmap,
    live: "",
    github: "",
  },
];
