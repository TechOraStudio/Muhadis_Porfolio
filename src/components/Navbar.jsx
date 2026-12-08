import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const MAIN_LINKS = [
  { label: "Work", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
];

const EXPLORE_LINKS = [
  { label: "Skills", to: "/skills" },
  { label: "Journey", to: "/journey" },
  { label: "Certificates", to: "/certificates" },
  { label: "Creative Work", to: "/creative-work" },
];

const ALL_LINKS = [
  { label: "Home", to: "/" },
  ...MAIN_LINKS,
  ...EXPLORE_LINKS,
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    const handleOutsideClick = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const isExploreActive = EXPLORE_LINKS.some((link) =>
    location.pathname.startsWith(link.to)
  );
  const closeMenus = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="site-nav" aria-label="Primary Navigation">
        <Link to="/" className="site-brand" aria-label="Muhammad Muhadis home">
          <span className="site-brand-mark">MM</span>
          <span className="site-brand-copy">
            <strong>Muhammad Muhadis</strong>
            <span>Software Engineer</span>
          </span>
        </Link>

        <div className="site-links">
          {MAIN_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenus}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="site-more" ref={moreRef}>
            <button
              type="button"
              className={`site-more-toggle${isExploreActive ? " active" : ""}`}
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
            >
              Explore <span aria-hidden="true">⌄</span>
            </button>
            {moreOpen && (
              <div className="site-more-menu">
                {EXPLORE_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeMenus}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
          <NavLink
            to="/contact"
            onClick={closeMenus}
            className={({ isActive }) =>
              `site-contact-link${isActive ? " active" : ""}`
            }
          >
            Start a Project <span aria-hidden="true">↗</span>
          </NavLink>
        </div>

        <button
          type="button"
          className="site-menu-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="site-mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <div className="site-mobile" id="site-mobile-menu">
          <ul>
            {ALL_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenus}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink
            to="/contact"
            onClick={closeMenus}
            className="site-mobile-contact"
          >
            Start a Project <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      )}
    </header>
  );
}
