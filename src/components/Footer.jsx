import { Link } from "react-router-dom";

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Journey", to: "/journey" },
  { label: "Certificates", to: "/certificates" },
  { label: "Creative Work", to: "/creative-work" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-gray-200 bg-[#FAFAF8] py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-base font-bold text-gray-900">
              Muhammad Muhadis
            </p>
            <p className="text-xs font-medium text-blue-600">
              Software Engineer · Custom Software &amp; Web Applications
            </p>
            <p className="mt-2 max-w-md text-sm text-gray-600">
              Building practical digital solutions that help businesses turn
              their ideas into reality.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Muhammad Muhadis. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="https://github.com/TechOraStudio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-gray-600 hover:text-blue-600"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/techOrastudio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-gray-600 hover:text-blue-600"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:muhadismgl.tech@gmail.com"
              className="text-xs font-semibold text-gray-600 hover:text-blue-600"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
