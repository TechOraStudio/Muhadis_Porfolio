import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import ServiceCard from "../components/ServiceCard";
import CTASection from "../components/CTASection";
import { SERVICES } from "../data/services";

export default function Services() {
  useEffect(() => {
    document.title = "Services | Muhammad Muhadis — Software Engineer";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Practical Digital Solutions Built Around"
        italicAccent="Real Business Needs"
        description="I help businesses and individuals turn ideas into reliable, maintainable software—focusing on clarity, usability, and clean engineering."
      />

      <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to discuss your project requirements?"
        description="Tell me about your workflow, goals, and timeline, and we can plan the right technical solution."
        buttonText="Start a Project"
      />
    </>
  );
}
