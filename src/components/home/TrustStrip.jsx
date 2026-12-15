import { Cog, ShieldCheck, Car, Trophy } from "lucide-react";
import StaggerGrid, { staggerItem } from "../animations/StaggerGrid";
import { motion } from "framer-motion";

const trustItems = [
  { icon: Cog, label: "Professional Auto Repair" },
  { icon: ShieldCheck, label: "Reliable Service" },
  { icon: Car, label: "Vehicle Diagnostics" },
  { icon: Trophy, label: "Customer Satisfaction" },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-black/5 bg-white">
      <div className="container-px mx-auto max-w-7xl py-5">
        <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {trustItems.map(({ icon: ItemIcon, label }) => (
            <motion.div key={label} variants={staggerItem} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <ItemIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-brand-navy">{label}</span>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
