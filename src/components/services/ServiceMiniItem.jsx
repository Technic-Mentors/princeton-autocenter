import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Icon from "../common/Icon";
import { staggerItem } from "../animations/StaggerGrid";

export default function ServiceMiniItem({ service }) {
  return (
    <motion.div variants={staggerItem} className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="group flex h-full min-h-[132px] flex-col items-center justify-center gap-2 rounded-xl border border-black/5 bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-md"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
          <Icon name={service.icon} className="h-5 w-5" />
        </span>
        <span className="text-xs font-semibold leading-tight text-brand-navy">{service.title}</span>
      </Link>
    </motion.div>
  );
}
