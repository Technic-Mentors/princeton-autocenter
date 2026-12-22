import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { DiagonalAccent } from "./Decorative";
import ContactCard from "./ContactCard";
import { images } from "../../data/images";

export default function PageHero({ eyebrow, title, description, crumb }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-10 sm:py-14 lg:py-20">
      <img
        src={images.bmwShowroomGlow}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/95 via-brand-navy/85 to-brand-navy/90 sm:bg-gradient-to-r sm:from-brand-navy sm:via-brand-navy/70 sm:to-transparent lg:from-brand-navy lg:via-brand-navy/75 lg:via-55% lg:to-brand-navy/45" />
      <DiagonalAccent className="right-[-80px] bottom-[-120px] opacity-60" />

      <div className="container-px relative mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl"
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

        <ContactCard className="order-first lg:order-none lg:ml-auto" />
      </div>
    </section>
  );
}
