import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col gap-3 max-w-2xl ${alignClass}`}
    >
      {eyebrow && (
        <span
          className={`flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider ${
            light ? "text-brand-red" : "text-brand-red"
          }`}
        >
          <span className="h-[2px] w-8 bg-brand-red" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight ${
          light ? "text-white" : "text-brand-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base sm:text-lg ${light ? "text-white/70" : "text-brand-muted"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
