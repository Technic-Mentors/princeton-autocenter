import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function StaggerGrid({ children, className = "", viewTrigger = true }) {
  const triggerProps = viewTrigger
    ? { whileInView: "show", viewport: { once: true, amount: 0.2 } }
    : { animate: "show" };

  return (
    <motion.div variants={container} initial="hidden" {...triggerProps} className={className}>
      {children}
    </motion.div>
  );
}
