import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function ServiceImageCard({ service, selected, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative flex items-center gap-3 rounded-xl border-2 p-2.5 text-left transition-colors duration-200 ${
        selected ? "border-brand-blue bg-brand-blue/5" : "border-black/10 bg-white hover:border-brand-blue/30"
      }`}
    >
      <span className="h-14 w-14 shrink-0 overflow-hidden rounded-lg">
        <img
          src={service.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold leading-tight text-brand-navy">{service.title}</span>
        <span className="mt-0.5 block truncate text-xs text-brand-muted">{service.cardCaption}</span>
      </span>
      {selected && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-blue text-white ring-2 ring-white">
          <Check className="h-3 w-3" />
        </span>
      )}
    </motion.button>
  );
}
