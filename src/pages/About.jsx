import { motion } from "framer-motion";
import { Award, Wrench, Cog, Fuel, Thermometer, Zap, ShieldCheck } from "lucide-react";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/animations/Reveal";
import StaggerGrid, { staggerItem } from "../components/animations/StaggerGrid";
import WhyChooseUs from "../components/home/WhyChooseUs";
import GalleryCta from "../components/home/GalleryCta";
import { images } from "../data/images";

const specialties = [
  { icon: Wrench, title: "Diesel Engine Repair & Smog Inspection" },
  { icon: Cog, title: "Engine Repair & Replacement" },
  { icon: Fuel, title: "Fuel System Repair & Replacement" },
  { icon: Thermometer, title: "Heating & A/C Repair" },
  { icon: Zap, title: "Auto Electrical Repair & Maintenance" },
  { icon: ShieldCheck, title: "Brake & Collision Repair" },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Princeton Auto Center"
        description="Family-owned, ASE certified, and committed to 100% customer satisfaction in Princeton, NJ."
        image={images.workshopLight}
        crumb="About Us"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-5 lg:items-center">
          <Reveal className="lg:col-span-2">
            <div className="relative">
              <img
                src={images.heroWorkshop}
                alt="Inside Princeton Auto Center's workshop"
                className="h-72 w-full rounded-2xl object-cover shadow-lg shadow-brand-navy/15 sm:h-80"
                loading="lazy"
              />
              <div className="absolute -bottom-5 left-5 flex items-center gap-2.5 rounded-xl bg-brand-blue px-4 py-2.5 shadow-lg">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/15 text-white">
                  <Award className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold leading-tight text-white">
                  ASE Certified
                  <br />
                  Mechanics
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-8 bg-brand-red" />
              Our Story
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              Princeton's Trusted Name in Auto Repair
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base">
              <p>
                Princeton Auto Center is the trusted name in auto repair and car
                performance upgrades in Princeton, NJ. We service all types of
                vehicles, with a specialization in car servicing and
                high-end repair. We're family-owned and operated, with a
                complete commitment to your total satisfaction and a 100%
                guarantee on every service.
              </p>
              <p>
                Our qualified automotive mechanics thoroughly inspect your
                engine, A/C, brakes, tires, battery, belts, hoses, wipers, and
                safety lights. We're equipped with everything needed to
                deliver high-quality auto repair, maintenance, collision
                repair, and painting services for every customer in
                Princeton.
              </p>
              <p>
                With a team of experienced, ASE certified mechanics and
                technicians, we're a full-service auto repair and brake
                repair shop offering reliable car repair and maintenance at
                an affordable price.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-light py-12 sm:py-16">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-8 bg-brand-red" />
              What We Specialize In
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              Complete Care for Every System in Your Vehicle
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map(({ icon: ItemIcon, title }) => (
              <motion.div
                key={title}
                variants={staggerItem}
                className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm shadow-brand-navy/5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <ItemIcon className="h-5 w-5" />
                </span>
                <h3 className="text-sm font-bold text-brand-navy sm:text-base">{title}</h3>
              </motion.div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <WhyChooseUs />
      <GalleryCta />
    </>
  );
}
