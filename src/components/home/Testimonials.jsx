import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../animations/Reveal";
import { testimonials } from "../../data/testimonials";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const current = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-brand-light py-12 sm:py-16">
      <div className="container-px relative mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
            <span className="h-[2px] w-8 bg-brand-red" />
            Testimonials
          </span>
          <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
            What Our Customers Say
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="relative mt-10 min-h-[170px]">
          <Quote className="mx-auto h-9 w-9 text-brand-blue/20" />
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -32 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mt-4"
            >
              <p className="text-lg font-medium leading-relaxed text-brand-navy sm:text-xl">
                "{current.quote}"
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-xs font-bold text-brand-blue">
                  {initials(current.name)}
                </span>
                <div className="text-left">
                  <p className="text-sm font-bold text-brand-navy">{current.name}</p>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-brand-red text-brand-red" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.25} className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-navy shadow-md transition-colors hover:bg-brand-blue hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-brand-red" : "w-2 bg-brand-navy/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-navy shadow-md transition-colors hover:bg-brand-blue hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
