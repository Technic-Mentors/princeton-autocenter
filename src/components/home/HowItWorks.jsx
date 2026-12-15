import { Car, CalendarCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import StaggerGrid, { staggerItem } from "../animations/StaggerGrid";

const steps = [
  { icon: Car, title: "Choose Your Service", text: "Pick from any of our ten expert automotive services." },
  { icon: CalendarCheck, title: "Schedule an Appointment", text: "Select a date and time that fits your schedule." },
  { icon: CheckCircle2, title: "Get Your Vehicle Serviced", text: "Our technicians take care of the rest, start to finish." },
];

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

        <StaggerGrid className="relative mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div className="absolute left-0 right-0 top-9 hidden h-0.5 bg-brand-light sm:block" />
          {steps.map(({ icon: ItemIcon, title, text }, i) => (
            <motion.div key={title} variants={staggerItem} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-brand-blue text-white shadow-lg shadow-brand-blue/30">
                <ItemIcon className="h-7 w-7" />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-bold text-brand-navy">{title}</h3>
              <p className="mt-2 max-w-xs text-sm text-brand-muted">{text}</p>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
