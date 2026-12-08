export default function CertificateCard({ certificate, onPreview }) {
  return (
    <article className="certificate-card">
      <button
        type="button"
        onClick={() => onPreview?.(certificate)}
        aria-label={`View ${certificate.title} certificate`}
      >
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate from ${certificate.issuer}`}
          loading="lazy"
        />
      </button>
      <div className="certificate-card-body">
        <div className="certificate-card-meta">
          <span>{certificate.category}</span>
          <span>{certificate.year}</span>
        </div>
        <h3>{certificate.title}</h3>
        <p>{certificate.issuer}</p>
      </div>
    </article>
  );
}
