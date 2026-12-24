import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import Button from "../common/Button";
import { businessInfo } from "../../data/businessInfo";
import { images } from "../../data/images";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy">
      <div className="absolute inset-0">
        <img
          src={images.bmwShowroomGlow}
          alt="Princeton Auto Center workshop"
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/95 via-brand-navy/85 to-brand-navy/90 sm:bg-gradient-to-r sm:from-brand-navy sm:via-brand-navy/70 sm:to-transparent lg:from-brand-navy lg:via-brand-navy/75 lg:via-55% lg:to-brand-navy/45" />
      </div>

      <div className="container-px relative mx-auto max-w-7xl py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-1.5 text-xl font-black uppercase tracking-wider text-white shadow-lg shadow-brand-red/40 sm:px-5 sm:py-2 sm:text-2xl lg:text-3xl"
          >
            Princeton Auto Center
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href={`mailto:${businessInfo.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg shadow-brand-red/40 transition-colors hover:bg-brand-red/90 sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              {businessInfo.email}
            </a>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-red px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg shadow-brand-red/40 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {businessInfo.address.full}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:text-5xl"
          >
            Professional <span className="text-brand-red">Auto Center</span>{" "}
            You Can Trust
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-lg text-base text-white/70 sm:text-lg"
          >
            Quality service, reliable repairs, and expert care for your vehicle
            — backed by a team that treats every car like it's our own.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 flex flex-wrap gap-4"
          >
            <Button to="/appointments" variant="primary">
              Book an Appointment
            </Button>
            <Button to="/services" variant="outline" icon={false}>
              Explore Services
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
