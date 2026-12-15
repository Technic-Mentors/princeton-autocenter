import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Icon from "../common/Icon";
import { staggerItem } from "../animations/StaggerGrid";
import { motion } from "framer-motion";

export default function ServiceCard({ service }) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-navy/10"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red text-white shadow-lg">
          <Icon name={service.icon} className="h-5 w-5" />
        </span>
      </div>

      <div className="flex flex-1 items-center justify-between gap-2 p-4">
        <h3 className="text-sm font-bold leading-tight text-brand-navy">{service.title}</h3>
        <Link
          to={`/services/${service.slug}`}
          aria-label={`Learn more about ${service.title}`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-navy transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <Link to={`/services/${service.slug}`} className="absolute inset-0" aria-hidden="true" tabIndex={-1} />
    </motion.div>
  );
}
