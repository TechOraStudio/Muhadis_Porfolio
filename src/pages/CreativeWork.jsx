import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";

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
        eyebrow="Creative Work"
        title="Graphic Design &"
        italicAccent="Visual Communication"
        description="Separate from my primary software engineering work, I also have a background in graphic design and visual branding."
      />

      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {CREATIVE_AREAS.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-7 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <h2 className="text-xl font-bold text-gray-900">{area.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
