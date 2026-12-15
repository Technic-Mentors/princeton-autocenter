import { motion } from "framer-motion";
import Button from "../common/Button";
import { images } from "../../data/images";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy">
      <div className="absolute inset-0">
        <img
          src={images.heroWorkshop}
          alt="Princeton Auto Repair workshop"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/70 to-transparent" />
      </div>

      <motion.div
        className="absolute -right-24 top-16 h-80 w-40 rotate-[18deg] bg-brand-blue/25 blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className="absolute -right-10 top-16 h-80 w-16 rotate-[18deg] bg-brand-red/30 blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.15 }}
      />

      <div className="container-px relative mx-auto flex max-w-7xl flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:py-24">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red sm:text-sm"
          >
            <span className="h-[2px] w-8 bg-brand-red" />
            Princeton Auto Repair
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Professional <span className="text-brand-red">Auto Repair</span>{" "}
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
