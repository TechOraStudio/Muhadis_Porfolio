import MDOrb from "./MDOrb";

export default function PageHeader({
  eyebrow,
  title,
  italicAccent,
  description,
  image,
  imageAlt = "",
}) {
  return (
    <section className={`page-heading${image ? " page-heading-with-image" : ""}`}>
      <div className="page-heading-inner">
        <p className="mono-label">{eyebrow}</p>
        <h1>
          {title}{" "}
          {italicAccent && <span className="serif-accent">{italicAccent}</span>}
        </h1>
        {description && <p>{description}</p>}
      </div>
      {!image && <MDOrb className="md-orb-page" />}
      {image && (
        <div className="page-heading-artwork">
          <img src={image} alt={imageAlt} />
        </div>
      )}
    </section>
  );
}
