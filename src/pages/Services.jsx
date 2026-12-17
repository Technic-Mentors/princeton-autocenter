import PageHero from "../components/common/PageHero";
import ServiceCard from "../components/services/ServiceCard";
import StaggerGrid from "../components/animations/StaggerGrid";
import Button from "../components/common/Button";
import { services } from "../data/services";
import { images } from "../data/images";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Our Services"
        description="Scheduled maintenance, flat tire and brake repairs, battery replacement, diagnostics, and engine overhauls—with free local pickup and delivery."
        image={images.speedometerBackground}
        crumb="Services"
      />

      <section className="bg-brand-light py-10 sm:py-14">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </StaggerGrid>

          <div className="mt-8 text-center">
            <Button to="/appointments" variant="secondary" className="mx-auto">
              Book Appointment
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
