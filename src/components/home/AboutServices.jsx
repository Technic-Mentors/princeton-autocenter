import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../common/Button";
import ServiceMiniItem from "../services/ServiceMiniItem";
import StaggerGrid from "../animations/StaggerGrid";
import Reveal from "../animations/Reveal";
import { images } from "../../data/images";
import { services } from "../../data/services";

export default function AboutServices() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-5 lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
            <span className="h-[2px] w-8 bg-brand-red" />
            About Princeton Auto Center
          </span>
          <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
            Built on Trust, Driven by Quality
          </h2>

          <div className="relative mt-5">
            <img
              src={images.modernWorkshop}
              alt="Inside Princeton Auto Center's workshop"
              className="h-56 w-full rounded-2xl object-cover shadow-lg shadow-brand-navy/15"
              loading="lazy"
            />
            <div className="absolute -bottom-4 left-4 flex items-center gap-2.5 rounded-xl bg-brand-blue px-4 py-2.5 shadow-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/15 text-white">
                <Users className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold leading-tight text-white">
                Expert
                <br />
                Technicians
              </span>
            </div>
          </div>

          <p className="mt-7 text-sm leading-relaxed text-brand-muted">
            Princeton Auto Center is the trusted name in auto repair and car
            performance upgrades in Princeton, NJ. We're a family-owned shop
            with ASE certified mechanics, backing every job — from engine and
            brake repair to A/C, electrical, and diagnostics — with a 100%
            satisfaction guarantee. Free local pickup and delivery is also
            available for your convenience.
          </p>
          <div className="mt-5">
            <Button to="/contact" variant="secondary">
              Learn More
            </Button>
          </div>
        </motion.div>

        <div className="lg:col-span-3">
          <Reveal>
            <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-8 bg-brand-red" />
              Our Services
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              Our Services
            </h2>
          </Reveal>

          <StaggerGrid className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {services.map((service) => (
              <ServiceMiniItem key={service.slug} service={service} />
            ))}
          </StaggerGrid>

          <div className="mt-6 text-center">
            <Link
              to="/services"
              className="group inline-flex items-center gap-1 text-sm font-bold text-brand-blue hover:text-brand-red"
            >
              View All Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
