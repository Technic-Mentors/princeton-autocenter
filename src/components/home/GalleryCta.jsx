import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../animations/Reveal";
import StaggerGrid, { staggerItem } from "../animations/StaggerGrid";
import Button from "../common/Button";
import { DiagonalAccent } from "../common/Decorative";
import { galleryImages } from "../../data/gallery";
import { images } from "../../data/images";

const preview = galleryImages.slice(0, 4);

export default function GalleryCta() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-5 lg:items-stretch">
        <Reveal className="lg:col-span-3">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
                <span className="h-[2px] w-8 bg-brand-red" />
                Our Gallery
              </span>
              <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
                A Glimpse Inside Our Shop
              </h2>
            </div>
            <Link
              to="/gallery"
              className="group hidden shrink-0 items-center gap-1 text-sm font-bold text-brand-blue hover:text-brand-red sm:inline-flex"
            >
              View All <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerGrid className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {preview.map((img) => (
              <motion.div
                key={img.id}
                variants={staggerItem}
                className="group relative aspect-square overflow-hidden rounded-xl"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </StaggerGrid>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl bg-brand-navy p-7 sm:p-8">
            <img
              src={images.blueCarMotion}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-25"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/90 to-brand-blue/30" />
            <DiagonalAccent className="right-[-60px] bottom-[-100px] opacity-50" />

            <div className="relative">
              <h2 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
                Ready to Keep Your Car in Top Condition?
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Schedule your next service today.
              </p>
              <div className="mt-5">
                <Button to="/appointments" variant="primary">
                  Book an Appointment
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
