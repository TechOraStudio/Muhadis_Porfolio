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

      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap gap-2">
            {CERTIFICATE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === category
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-200 bg-[#FAFAF8] text-gray-700 hover:border-gray-300 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-gray-500">
                  {previewCert.issuer} · {previewCert.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
              >
                Close ✕
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="max-h-[75vh] w-full rounded-xl bg-gray-50 object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
