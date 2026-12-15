import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, ShieldCheck, Trophy, Check, X } from "lucide-react";
import Reveal from "../components/animations/Reveal";
import Button from "../components/common/Button";
import Icon from "../components/common/Icon";
import FaqAccordion from "../components/services/FaqAccordion";
import ServiceCard from "../components/services/ServiceCard";
import QuickBookWidget from "../components/services/QuickBookWidget";
import StaggerGrid from "../components/animations/StaggerGrid";
import { DiagonalAccent, WaveDivider } from "../components/common/Decorative";
import { getServiceBySlug, getRelatedServices } from "../data/services";
import { images } from "../data/images";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = getRelatedServices(service);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-navy pb-16 pt-8 sm:pb-20 sm:pt-12">
        <img
          src={service.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent" />
        <DiagonalAccent className="-right-16 -top-16 opacity-70" />

        <div className="container-px relative mx-auto max-w-7xl">
          <Link
            to="/services"
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-7 bg-brand-red" />
              {service.title}
            </span>
            <h1 className="text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
              <span className="block text-white">{service.tagline.line1}</span>
              <span className="block text-brand-red">{service.tagline.line2}</span>
            </h1>
            <p className="mt-4 text-sm text-white/70 sm:text-base">
              {service.shortDescription}
            </p>
            <div className="mt-6">
              <Button to="/appointments" variant="primary">
                Book Appointment
              </Button>
            </div>
          </motion.div>
        </div>

        <WaveDivider className="h-12 sm:h-16" />
        <DiagonalAccent className="-right-10 bottom-[-150px] rotate-12 opacity-40" />
      </section>

      <section className="relative overflow-hidden bg-brand-light py-10 sm:py-14">
        <DiagonalAccent className="-left-24 -top-24 -scale-x-100 opacity-20" />

        <div className="container-px relative mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="mb-2 inline-flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-px w-8 bg-brand-red/40" />
              Why Choose Us
              <span className="h-px w-8 bg-brand-red/40" />
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              Your Trusted <span className="text-brand-red">Auto Repair</span> Partner
            </h2>
            <p className="mt-3 text-sm text-brand-muted sm:text-base">
              We're committed to providing high-quality auto repair and maintenance
              with honesty, transparency, and exceptional service.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal className="relative overflow-hidden rounded-2xl bg-red-50 p-6 ring-1 ring-red-100 sm:p-7">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-2/5 overflow-hidden">
                <img
                  src={service.image}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{
                    maskImage: "linear-gradient(to right, transparent, black 45%)",
                    WebkitMaskImage: "linear-gradient(to right, transparent, black 45%)",
                  }}
                />
                <div className="absolute inset-0 bg-red-50/50 sm:hidden" />
              </div>
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red text-white">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                  <div className="max-w-[78%]">
                    <h2 className="text-lg font-bold text-brand-navy">Common Problems</h2>
                    <p className="text-xs text-brand-muted">Don't ignore these warning signs:</p>
                  </div>
                </div>
                <ul className="mt-5 flex max-w-[78%] flex-col gap-3">
                  {service.commonProblems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-brand-muted">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-brand-red">
                        <X className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="relative overflow-hidden rounded-2xl bg-blue-50 p-6 ring-1 ring-blue-100 sm:p-7">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-2/5 overflow-hidden">
                <img
                  src={images.speedometerCar}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{
                    maskImage: "linear-gradient(to right, transparent, black 45%)",
                    WebkitMaskImage: "linear-gradient(to right, transparent, black 45%)",
                  }}
                />
                <div className="absolute inset-0 bg-blue-50/50 sm:hidden" />
              </div>
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div className="max-w-[78%]">
                    <h2 className="text-lg font-bold text-brand-navy">What's Included</h2>
                    <p className="text-xs text-brand-muted">Our thorough inspection covers:</p>
                  </div>
                </div>
                <ul className="mt-5 flex max-w-[78%] flex-col gap-3">
                  {service.whatsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-brand-muted">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-brand-blue">
                        <Check className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="relative mt-10 overflow-hidden rounded-2xl bg-brand-navy p-7 sm:p-9">
            <DiagonalAccent className="-right-16 -bottom-24 opacity-30" />
            <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-5">
              <div className="flex flex-col items-center gap-2.5 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/15 text-yellow-400">
                  <Trophy className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-white">Benefits</span>
                <span className="text-xs leading-tight text-white/60">{service.benefitsIntro}</span>
              </div>
              {service.benefits.map((benefit) => (
                <div key={benefit.text} className="flex flex-col items-center gap-2.5 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-brand-red">
                    <Icon name={benefit.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium leading-tight text-white/80">{benefit.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-10">
            <Reveal>
              <h2 className="text-xl font-bold text-brand-navy">Frequently Asked Questions</h2>
            </Reveal>
            <div className="mt-5 max-w-3xl">
              <FaqAccordion faqs={service.faqs} />
            </div>
          </div>

          <Reveal className="mt-10">
            <QuickBookWidget defaultService={service.slug} />
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-brand-light py-10 sm:py-14">
          <div className="container-px mx-auto max-w-7xl">
            <Reveal>
              <h2 className="text-xl font-bold text-brand-navy sm:text-2xl">Related Services</h2>
            </Reveal>
            <StaggerGrid className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}
    </>
  );
}
