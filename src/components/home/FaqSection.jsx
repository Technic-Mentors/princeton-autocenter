import { CalendarPlus, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import FaqAccordion from "../services/FaqAccordion";
import Reveal from "../animations/Reveal";
import { generalFaqs } from "../../data/faqs";
import { businessInfo } from "../../data/businessInfo";

export default function FaqSection() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessInfo.address.full)}`;

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <div>
          <Reveal className="text-center lg:text-left">
            <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red lg:justify-start">
              <span className="h-[2px] w-8 bg-brand-red" />
              FAQ
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-brand-muted sm:text-base lg:mx-0">
              Answers to the questions we hear most often. Still have one? Reach out and we're happy to help.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <FaqAccordion faqs={generalFaqs} />
          </Reveal>
          <Reveal delay={0.15} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/appointments"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-red/20 transition-colors hover:bg-brand-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
            >
              <CalendarPlus className="h-4 w-4" />
              Book an Appointment
            </Link>
            <a
              href={businessInfo.phoneHref}
              aria-label={`Call Princeton Auto Center at ${businessInfo.phone}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4" />
              Call {businessInfo.phone}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="min-w-0">
          <h2 className="text-xl font-extrabold text-brand-navy sm:text-2xl">
            Visit Princeton Auto Center
          </h2>
          <p className="mt-2 text-sm text-brand-muted">{businessInfo.address.full}</p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex font-bold text-brand-blue hover:text-brand-red"
          >
            Get Directions
          </a>
          <div className="relative left-1/2 mt-5 w-screen -translate-x-1/2 overflow-hidden ring-1 ring-black/5 sm:static sm:left-auto sm:w-full sm:translate-x-0 sm:rounded-2xl">
            <iframe
              title="Princeton Auto Center location"
              src={businessInfo.mapEmbedSrc}
              width="600"
              height="450"
              className="h-[340px] w-full sm:h-[350px] lg:h-[400px]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
