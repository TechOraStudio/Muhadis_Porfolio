import { TECHORA_STUDIO } from "../data/techoraStudio";

export default function TechOraStudioDetails() {
  return (
    <div className="techora-project-content">
      <div className="techora-project-overview">
        <article>
          <p className="mono-label section-label">Long-term vision</p>
          <h2>Learning connected to meaningful opportunities.</h2>
          <p>{TECHORA_STUDIO.vision}</p>
        </article>
        <article>
          <p className="mono-label section-label">Mission</p>
          <h2>Learn by building, with support to grow.</h2>
          <p>{TECHORA_STUDIO.mission}</p>
        </article>
      </div>

      <section className="techora-detail-section">
        <div className="techora-detail-heading">
          <p className="mono-label section-label">Planned departments</p>
          <h2>Different paths, one learning community.</h2>
        </div>
        <div className="techora-department-details">
          {TECHORA_STUDIO.departments.map((department, index) => (
            <article key={department.name}>
              <span className="mono-label">0{index + 1}</span>
              <h3>{department.name}</h3>
              <ul>
                {department.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="techora-detail-section">
        <div className="techora-detail-heading">
          <p className="mono-label section-label">Future roadmap</p>
          <h2>A direction, not a launch schedule.</h2>
        </div>
        <div className="techora-roadmap-details">
          {TECHORA_STUDIO.roadmap.map((stage) => (
            <article key={stage.stage}>
              <span className="mono-label">{stage.stage}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="techora-detail-section techora-objectives">
        <div className="techora-detail-heading">
          <p className="mono-label section-label">Long-term objectives</p>
          <h2>What this vision hopes to make possible.</h2>
        </div>
        <ul>
          {TECHORA_STUDIO.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
