import { ShieldCheck, Wrench, Gauge, Users } from "lucide-react";
import { motion } from "framer-motion";
import StaggerGrid, { staggerItem } from "../animations/StaggerGrid";
import Reveal from "../animations/Reveal";
import { DiagonalAccent, RingAccent } from "../common/Decorative";

const points = [
  { icon: Wrench, title: "Reliable Repairs", text: "Lasting repairs backed by quality parts and skilled hands." },
  { icon: ShieldCheck, title: "Professional Service", text: "Courteous, transparent service from start to finish." },
  { icon: Gauge, title: "Vehicle Diagnostics", text: "Advanced diagnostic technology for accurate solutions." },
  { icon: Users, title: "Customer-Focused Approach", text: "Honest advice and fair pricing, every single visit." },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-12 sm:py-16">
      <DiagonalAccent className="-left-24 -top-16 opacity-40" />
      <RingAccent className="-right-16 bottom-[-90px] hidden lg:block" />

      <div className="container-px relative mx-auto max-w-7xl">
        <Reveal>
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
            <span className="h-[2px] w-8 bg-brand-red" />
            Why Choose Us
          </span>
          <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            A Shop Built Around Your Trust
          </h2>
        </Reveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: ItemIcon, title, text }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10"
            >
              <motion.span
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red text-white shadow-lg shadow-brand-red/30"
                whileHover={{ rotate: 12 }}
              >
                <ItemIcon className="h-6 w-6" />
              </motion.span>
              <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{text}</p>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
