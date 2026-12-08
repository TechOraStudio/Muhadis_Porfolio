import { useState, useEffect } from "react";
import frontendCertificate from "../assets/frontend.png";
import pythonCertificate from "../assets/python.png";
import ieeeCertificate from "../assets/ieee.png";

const CERTIFICATES = [
  {
    id: "frontend-piti-2025",
    title: "Frontend Web Development",
    issuer: "Promotezz International Training Institute (PITI)",
    year: "2025",
    category: "Development",
    image: frontendCertificate,
  },
  {
    id: "python-piti-2026",
    title: "Python Programming",
    issuer: "Promotezz International Training Institute (PITI)",
    year: "2026",
    category: "Python",
    image: pythonCertificate,
  },
  {
    id: "ieee-iub-2026",
    title: "IEEE IUB Participation",
    issuer: "The Islamia University of Bahawalpur (IUB)",
    year: "2026",
    category: "Participation",
    image: ieeeCertificate,
  },
];

const CATEGORIES = ["All", "Development", "Python", "Participation"];

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [previewCert, setPreviewCert] = useState(null);

  const filtered =
    activeCategory === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="certificates"
      className="border-t border-gray-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
              Certificates &amp; Achievements
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Verified{" "}
              <span className="font-serif-display font-normal italic text-blue-600">
                Training &amp; Credentials
              </span>
            </h2>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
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
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <article
              key={cert.id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-[#FAFAF8] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="relative block aspect-[4/3] w-full overflow-hidden border-b border-gray-200 bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label={`View ${cert.title} certificate`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-lg bg-gray-900/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  Click to enlarge
                </span>
              </button>

              <div className="p-5">
                <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                  <span className="text-blue-600 font-semibold">
                    {cert.category}
                  </span>
                  <span>{cert.year}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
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
              className="max-h-[75vh] w-full rounded-xl object-contain bg-gray-50"
            />
          </div>
        </div>
      )}
    </section>
  );
}
