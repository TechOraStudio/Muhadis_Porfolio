import { Link } from "react-router-dom";
import { TECHORA_STUDIO } from "../data/techoraStudio";

export default function TechOraStudioSection({ compact = false }) {
  if (compact) {
    return (
      <section className="techora-compact-wrap">
        <div className="techora-compact">
          <div className="techora-section-heading">
            <div>
              <p className="mono-label">A future in the making</p>
              <h2>{TECHORA_STUDIO.name}</h2>
            </div>
            <span className="techora-status">{TECHORA_STUDIO.status}</span>
          </div>
          <p className="techora-tagline">{TECHORA_STUDIO.tagline}</p>
          <p>{TECHORA_STUDIO.vision}</p>
          <Link to="/projects/techora-studio" className="text-link">
            Explore the vision <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="folio-section techora-section">
      <div className="techora-inner">
        <div className="techora-section-heading">
          <div>
            <p className="mono-label">Future initiative / TechOra Studio</p>
            <h2>{TECHORA_STUDIO.name}</h2>
          </div>
          <span className="techora-status">{TECHORA_STUDIO.status}</span>
        </div>

        <p className="techora-tagline serif-accent">{TECHORA_STUDIO.tagline}</p>

        <div className="techora-intro">
          <p>{TECHORA_STUDIO.vision}</p>
          <div>
            <span className="mono-label">Mission</span>
            <p>{TECHORA_STUDIO.mission}</p>
          </div>
        </div>

        <div className="techora-departments">
          {TECHORA_STUDIO.departments.map((department, index) => (
            <article key={department.name} className="techora-department">
              <span className="mono-label">0{index + 1}</span>
              <h3>{department.name}</h3>
              <p>{department.areas.slice(0, 3).join(" · ")}</p>
            </article>
          ))}
        </div>

        <div className="techora-bottom">
          <div className="techora-roadmap">
            <span className="mono-label">A long-term direction</span>
            <div>
              {TECHORA_STUDIO.roadmap.map((stage) => (
                <span key={stage.stage}>
                  {stage.stage} / {stage.title}
                </span>
              ))}
            </div>
          </div>
          <Link to="/projects/techora-studio" className="button-primary">
            Explore the vision <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
