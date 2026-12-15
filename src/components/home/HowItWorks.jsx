import { Car, CalendarCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import StaggerGrid, { staggerItem } from "../animations/StaggerGrid";

const steps = [
  { icon: Car, title: "Choose Your Service", text: "Pick from any of our ten expert automotive services." },
  { icon: CalendarCheck, title: "Schedule an Appointment", text: "Select a date and time that fits your schedule." },
  { icon: CheckCircle2, title: "Get Your Vehicle Serviced", text: "Our technicians take care of the rest, start to finish." },
];

function StepCircle({ icon: ItemIcon, index }) {
  return (
    <span className="relative z-10 flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg shadow-brand-blue/30">
      <ItemIcon className="h-7 w-7" />
      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">
        {index + 1}
      </span>
    </span>
  );
}

export default function HowItWorks() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-px mx-auto max-w-7xl text-center">
        <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
          <span className="h-[2px] w-8 bg-brand-red" />
          How It Works
        </span>
        <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
          Getting Service Is Simple
        </h2>

        {/* Mobile: vertical timeline with an animated connecting line */}
        <div className="mt-10 flex flex-col sm:hidden">
          {steps.map(({ icon: ItemIcon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
              className="flex gap-4 text-left"
            >
              <div className="flex flex-col items-center">
                <StepCircle icon={ItemIcon} index={i} />
                {i < steps.length - 1 && (
                  <div className="relative my-2 w-0.5 flex-1 overflow-hidden rounded-full bg-brand-light">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.6, ease: "easeInOut", delay: i * 0.15 + 0.2 }}
                      style={{ transformOrigin: "top" }}
                      className="absolute inset-0 bg-brand-blue"
                    />
                  </div>
                )}
              </div>
              <div className={i < steps.length - 1 ? "pb-8" : ""}>
                <h3 className="text-lg font-bold text-brand-navy">{title}</h3>
                <p className="mt-2 max-w-xs text-sm text-brand-muted">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: horizontal progress line connecting all three steps */}
        <StaggerGrid className="relative mt-10 hidden grid-cols-3 gap-10 sm:grid">
          <div className="absolute left-0 right-0 top-9 h-0.5 overflow-hidden bg-brand-light">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, ease: "easeInOut", delay: 0.2 }}
              style={{ transformOrigin: "left" }}
              className="absolute inset-0 bg-brand-blue"
            />
          </div>
          {steps.map(({ icon: ItemIcon, title, text }, i) => (
            <motion.div key={title} variants={staggerItem} className="relative flex flex-col items-center text-center">
              <StepCircle icon={ItemIcon} index={i} />
              <h3 className="mt-5 text-lg font-bold text-brand-navy">{title}</h3>
              <p className="mt-2 max-w-xs text-sm text-brand-muted">{text}</p>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
