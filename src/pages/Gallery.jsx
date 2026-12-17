import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import PageHero from "../components/common/PageHero";
import StaggerGrid, { staggerItem } from "../components/animations/StaggerGrid";
import Lightbox from "../components/common/Lightbox";
import { galleryCategories, galleryImages } from "../data/gallery";
import { images } from "../data/images";

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? galleryImages
        : galleryImages.filter((img) => img.category === category),
    [category]
  );

  const close = () => setActiveIndex(null);
  const next = () => setActiveIndex((i) => (i + 1) % filtered.length);
  const prev = () => setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);

  return (
    <>
      <PageHero
        eyebrow="Our Gallery"
        title="A Look Inside Princeton Auto Center"
        description="Browse our workshop, equipment, and real repairs across every category of service we offer."
        image={images.checkeredRacing}
        crumb="Gallery"
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  category === cat
                    ? "bg-brand-blue text-white"
                    : "bg-brand-light text-brand-navy hover:bg-brand-blue/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <StaggerGrid
            key={category}
            viewTrigger={false}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((img, i) => (
              <motion.button
                key={img.id}
                variants={staggerItem}
                onClick={() => setActiveIndex(i)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl text-left"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-brand-navy/80 via-brand-navy/0 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Expand className="h-3.5 w-3.5" /> {img.caption}
                  </span>
                </div>
              </motion.button>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <Lightbox images={filtered} index={activeIndex} onClose={close} onNext={next} onPrev={prev} />
    </>
  );
}
