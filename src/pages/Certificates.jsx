import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import CertificateCard from "../components/CertificateCard";
import CTASection from "../components/CTASection";
import { CERTIFICATES, CERTIFICATE_CATEGORIES } from "../data/certificates";

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    document.title = "Certificates | Muhammad Muhadis — Software Engineer";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filtered =
    activeCategory === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Certificates & Achievements"
        title="Verified"
        italicAccent="Training & Credentials"
        description="A collection of verified training certificates and participation credentials. Click any certificate to view it in full size."
      />

      <section className="page-content">
        <div className="page-inner">
          <div className="certificate-filters">
            {CERTIFICATE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`filter-chip${activeCategory === category ? " is-active" : ""}`}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="certificate-grid">
            {filtered.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onPreview={setPreviewCert}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="folio-modal-backdrop"
          onClick={() => setPreviewCert(null)}
        >
          <div className="folio-modal" onClick={(e) => e.stopPropagation()}>
            <div className="folio-modal-head">
              <div>
                <h3>{previewCert.title}</h3>
                <p>
                  {previewCert.issuer} · {previewCert.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
              >
                Close ✕
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
            />
          </div>
        </div>
      )}
    </>
  );
}
