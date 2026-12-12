import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import MDOrb from "../components/MDOrb";

const CREATIVE_AREAS = [
  {
    title: "Social Media Designs",
    description:
      "Clean, engaging visual posts and campaign graphics tailored for digital platforms.",
  },
  {
    title: "Branding & Logo Design",
    description:
      "Visual identity elements, typography pairing, and minimal brand marks.",
  },
  {
    title: "Posters & Promotional Graphics",
    description:
      "Event posters, announcements, and promotional layouts with clear visual hierarchy.",
  },
  {
    title: "YouTube Thumbnails",
    description:
      "High-contrast, readable thumbnails designed to communicate video topics at a glance.",
  },
];

export default function CreativeWork() {
  useEffect(() => {
    document.title = "Creative Work | Muhammad Muhadis — Graphic Design";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Creative work / Visual communication"
        title="A different kind"
        italicAccent="of problem solving"
        description="Separate from my primary software engineering work, I also explore visual identity, social content, and communication through graphic design."
      />
      <section className="page-content">
        <div className="page-inner creative-grid">
          {CREATIVE_AREAS.map((area, index) => (
            <article key={area.title} className="creative-panel">
              <MDOrb className="md-orb-creative" />
              <span className="creative-index">0{index + 1}</span>
              <span className="creative-panel-label">Visual practice</span>
              <div>
                <h2>{area.title}</h2>
                <p>{area.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
