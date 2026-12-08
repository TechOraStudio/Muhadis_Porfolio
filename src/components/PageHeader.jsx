export default function PageHeader({ eyebrow, title, italicAccent, description }) {
  return (
    <section className="page-heading">
      <div className="page-heading-inner">
        <p className="mono-label">{eyebrow}</p>
        <h1>
          {title}{" "}
          {italicAccent && <span className="serif-accent">{italicAccent}</span>}
        </h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
