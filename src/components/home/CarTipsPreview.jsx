import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import StaggerGrid, { staggerItem } from "../animations/StaggerGrid";
import Reveal from "../animations/Reveal";
import { DiagonalAccent } from "../common/Decorative";
import { blogPosts } from "../../data/blogPosts";

const latest = [...blogPosts]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 3);

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function CarTipsPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16">
      <DiagonalAccent className="-right-16 -top-16 opacity-20" />

      <div className="container-px relative mx-auto max-w-7xl">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-8 bg-brand-red" />
              Car Tips
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              Expert Advice to Keep You on the Road
            </h2>
          </div>
          <Link
            to="/car-tips"
            className="group hidden shrink-0 items-center gap-1 text-sm font-bold text-brand-blue hover:text-brand-red sm:inline-flex"
          >
            View All Articles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <StaggerGrid className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {latest.map((post) => (
            <motion.div key={post.slug} variants={staggerItem}>
              <Link
                to={`/car-tips/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-brand-blue px-3 py-1 text-[11px] font-bold text-white">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-bold leading-snug text-brand-navy">{post.title}</h3>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-brand-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(post.date)}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </StaggerGrid>

        <div className="mt-6 text-center sm:hidden">
          <Link to="/car-tips" className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue">
            View All Articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
