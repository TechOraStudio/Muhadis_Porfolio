import taskFlowImage from "../assets/task-flow.png";
import ecommerceImage from "../assets/e-commerce.png";
import skyPulseImage from "../assets/skypulse.png";
import developerPortfolioImage from "../assets/developer-portfolio.png";
import schoolManagementImage from "../assets/School management.jpeg";
import communityBlogImage from "../assets/comunity blog.jpeg";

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
    github: "",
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
    title: "E-Commerce Sales Analytics",
    category: "Backend & Data System",
    projectType: "Personal Project",
    status: "Completed",
    featured: false,
    shortIntro:
      "A Python-based sales management and analytics system for handling products, customers, orders, and revenue data with MySQL database integration.",
    problem:
      "Track products, customer orders, and revenue figures reliably using structured object-oriented code and relational storage.",
    objective:
      "Build a modular Python backend application integrated with MySQL for structured data management.",
    solution:
      "Designed object-oriented Python modules connected to MySQL via PyMySQL for CRUD operations and sales aggregation.",
    role: "Backend Developer",
    technologies: ["Python", "OOP", "MySQL", "PyMySQL"],
    features: [
      "Object-oriented product, customer, and order models",
      "MySQL database integration via PyMySQL",
      "Revenue and sales data aggregation",
    ],
    implementationDetails:
      "Separates database connection handling from business logic for clean maintainability.",
    image: ecommerceImage,
    live: "",
    github: "https://github.com/TechOraStudio",
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    category: "Personal Brand",
    projectType: "Personal Project",
    status: "Active",
    featured: false,
    shortIntro:
      "This multi-page software engineering portfolio designed to showcase real projects, technical capabilities, and a clear development process.",
    problem:
      "Present technical skills, real project case studies, and services in a trustworthy, conversion-focused format.",
    objective:
      "Create an editorial, high-performance React application deployed on GitHub Pages.",
    solution:
      "Built with React 19, Vite, Tailwind CSS, React Router, GSAP, and EmailJS.",
    role: "Designer & Frontend Engineer",
    technologies: ["React", "React Router", "Vite", "Tailwind CSS", "GSAP", "EmailJS"],
    features: [
      "Multi-page architecture with dedicated routes",
      "Interactive project case studies and portfolio project gallery",
      "Working EmailJS project inquiry form",
    ],
    implementationDetails:
      "Configured with GitHub Pages SPA fallback routing and automated GitHub Actions deployment.",
    image: developerPortfolioImage,
    live: "https://techorastudio.github.io/Muhadis_Porfolio/",
    github: "https://github.com/TechOraStudio/Muhadis_Porfolio",
  },
];
