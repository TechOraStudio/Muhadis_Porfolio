import { Link } from "react-router-dom";

export default function ServiceCard({ service, compact = false }) {
  return (
    <article className="service-card">
      <div>
        <div className="service-card-top mono-label">
          <span>{service.number}</span>
          <span aria-hidden="true">↗</span>
        </div>
        <h3>
          <Link to={`/services/${service.id}`}>{service.title}</Link>
        </h3>
        <p>{compact ? service.shortDescription : service.fullDescription}</p>
      </div>

      {compact ? (
        <Link to={`/services/${service.id}`}>
          Learn about this service <span aria-hidden="true">↗</span>
        </Link>
      ) : (
        <div className="service-detail">
          <h4>What I develop</h4>
          <div className="service-tags">
            {service.deliverables.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <h4 style={{ marginTop: "1.2rem" }}>Technologies</h4>
          <div className="service-tags">
            {service.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
