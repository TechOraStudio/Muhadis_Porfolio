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
        description="Explore software, web, backend, database, and application development—from complete digital products to focused improvements."
      />

      <section className="page-content">
        <div className="page-inner">
          <div className="service-listing-grid">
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
