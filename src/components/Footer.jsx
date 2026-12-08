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
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <p className="footer-name">Muhammad Muhadis</p>
          <p className="footer-role">
            Software Engineer · Custom Software &amp; Web Applications
          </p>
          <p className="footer-description">
            Building practical digital solutions that help businesses turn
            their ideas into something useful, clear, and real.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer Navigation">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Muhammad Muhadis. All rights reserved.</p>
        <div className="footer-socials">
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
          <a href="mailto:muhadismgl.tech@gmail.com">Email</a>
          <button type="button" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
