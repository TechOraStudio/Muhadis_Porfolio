import { Link } from "react-router-dom";
import MDOrb from "./MDOrb";

export default function CTASection({
  title = "Have an idea? Let's turn it into something real.",
  description = "Whether you need a custom business application, a management system, or a modern website, let's discuss your requirements.",
  buttonText = "Contact Me",
  to = "/contact",
}) {
  return (
    <section className="folio-cta-section">
      <div className="folio-cta-panel">
        <div className="folio-cta-copy">
          <p className="mono-label">Have a good problem to solve?</p>
          <h2>
              {title}
          </h2>
          <p>{description}</p>
        </div>

        <Link to={to} className="button-primary">
          {buttonText} <span aria-hidden="true">↗</span>
        </Link>
        <MDOrb className="md-orb-cta" />
      </div>
    </section>
  );
}
