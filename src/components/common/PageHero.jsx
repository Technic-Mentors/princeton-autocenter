import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { DiagonalAccent } from "./Decorative";

export default function PageHero({ eyebrow, title, description, image, crumb }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-10 sm:py-14">
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/75 to-transparent" />
      <DiagonalAccent className="right-[-80px] top-[-80px] opacity-60" />

      <div className="container-px relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="mb-2 flex items-center gap-1.5 text-xs text-white/60">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">{crumb || title}</span>
          </div>
          {eyebrow && (
            <span className="mb-1.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-7 bg-brand-red" />
              {eyebrow}
            </span>
          )}
          <h1 className="max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">{description}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
