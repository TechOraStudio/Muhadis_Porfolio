import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";

const DESIGN_ASSETS = Object.fromEntries(
  Object.entries(
    import.meta.glob("../assets/Portfolio Creative  Design/*.{png,jpg,jpeg}", {
      eager: true,
      query: "?url",
      import: "default",
    }),
  ).map(([path, url]) => [path.split("/").pop(), url]),
);

const getDesignImage = (filename) => {
  const image = DESIGN_ASSETS[filename];
  if (!image) {
    throw new Error(`Creative design asset not found: ${filename}`);
  }
  return image;
};

const CREATIVE_AREAS = [
  {
    title: "Social Media Designs",
    description:
      "Social posts, campaign visuals, and promotional graphics for digital platforms.",
    files: [
      "1.png",
      "3.png",
      "4.png",
      "5.png",
      "6.png",
      "7.png",
      "8.png",
      "9.png",
      "10.png",
      "11.png",
      "9 نومبر — یومِ اقبال (1).png",
      "Ai WONT REPLACE.png",
      "New Designers be like.png",
      "Social media 1.jpeg",
      "social media 2.jpeg",
      "Services.png",
    ],
  },
  {
    title: "Branding & Business Design",
    description:
      "Brand marks, identity pieces, and business collateral.",
    files: [
      "2.png",
      "Brnding poster.png",
      "Business Card.png",
      "M.png",
      "M (1).png",
      "Standee design for website services.png",
      "Untitled design.png",
    ],
  },
  {
    title: "Typography & Quote Posters",
    description:
      "Expressive type-led layouts and quote poster explorations.",
    files: [
      "1.jpeg",
      "2.jpeg",
      "3.jpeg",
      "4.jpeg",
      "design 1.png",
      "design 2.png",
      "design 3.png",
    ],
  },
  {
    title: "Illustration & Concept Design",
    description:
      "Illustration and concept-led creative experiments.",
    files: ["doremoon.jpeg", "task illustrator.jpeg"],
  },
].map((area) => ({
  ...area,
  images: area.files.map((filename) => ({
    filename,
    src: getDesignImage(filename),
  })),
}));

export default function CreativeWork() {
  const [selectedArea, setSelectedArea] = useState(null);

  useEffect(() => {
    document.title = "Creative Work | Muhammad Muhadis — Graphic Design";
  }, []);

  useEffect(() => {
    if (!selectedArea) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedArea(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedArea]);

  return (
    <>
      <PageHeader
        eyebrow="Creative work / Visual communication"
        title="A different kind"
        italicAccent="of problem solving"
        description="A selection of my graphic design work across social media, branding, typography, and illustration."
      />
      <section className="page-content">
        <div className="page-inner">
          <div className="creative-gallery-grid">
            {CREATIVE_AREAS.map((area, index) => (
              <button
                key={area.title}
                type="button"
                className="creative-category-card"
                onClick={() => setSelectedArea(area)}
                aria-label={`View ${area.images.length} ${area.title} designs`}
              >
                <span className="creative-category-image">
                  <img
                    src={area.images[0].src}
                    alt={`${area.title} preview`}
                    loading="lazy"
                  />
                  <span className="creative-category-count">
                    {area.images.length} designs
                  </span>
                </span>
                <span className="creative-category-content">
                  <span className="creative-index">0{index + 1}</span>
                  <span className="creative-panel-label">Visual practice</span>
                  <span className="creative-category-title">{area.title}</span>
                  <span className="creative-category-description">
                    {area.description}
                  </span>
                  <span className="creative-category-link">
                    View designs <span aria-hidden="true">→</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {selectedArea && (
        <div
          className="creative-gallery-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="creative-gallery-title"
          onClick={() => setSelectedArea(null)}
        >
          <div
            className="creative-gallery-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="creative-gallery-heading">
              <div>
                <p className="mono-label">Selected designs</p>
                <h2 id="creative-gallery-title">{selectedArea.title}</h2>
                <p>{selectedArea.description}</p>
              </div>
              <button
                type="button"
                className="creative-gallery-close"
                onClick={() => setSelectedArea(null)}
                aria-label="Close design gallery"
              >
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="creative-gallery-images">
              {selectedArea.images.map((image) => (
                <figure key={image.filename}>
                  <img src={image.src} alt={image.filename} loading="lazy" />
                  <figcaption>{image.filename}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
      <CTASection />
    </>
  );
}
