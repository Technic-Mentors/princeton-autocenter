import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "../../data/services";
import Icon from "../common/Icon";
import { ArrowRight } from "lucide-react";

export default function ServicesMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute left-0 top-full z-40 mt-3 w-[min(90vw,480px)] overflow-hidden rounded-2xl border border-black/5 bg-white shadow-2xl shadow-brand-navy/15"
        >
          <div className="max-h-[60vh] overflow-y-auto p-4">
            <div className="grid grid-cols-3 gap-2">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onClick={onClose}
                  className="group flex flex-col items-center gap-1.5 rounded-xl border border-black/5 p-2.5 text-center transition-colors hover:border-brand-blue/30 hover:bg-brand-light"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                    <Icon name={service.icon} className="h-4 w-4" />
                  </span>
                  <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-brand-navy">
                    {service.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 bg-brand-navy px-4 py-3">
            <span className="text-xs font-medium text-white">
              Not sure what you need?
            </span>
            <Link
              to="/appointments"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-red hover:text-white"
            >
              Book Now <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
