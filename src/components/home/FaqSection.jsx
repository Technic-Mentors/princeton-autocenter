import FaqAccordion from "../services/FaqAccordion";
import Reveal from "../animations/Reveal";
import { generalFaqs } from "../../data/faqs";

export default function FaqSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
            <span className="h-[2px] w-8 bg-brand-red" />
            FAQ
          </span>
          <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-muted sm:text-base">
            Answers to the questions we hear most often. Still have one? Reach out and we're happy to help.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8">
          <FaqAccordion faqs={generalFaqs} />
        </Reveal>
      </div>
    </section>
  );
}
