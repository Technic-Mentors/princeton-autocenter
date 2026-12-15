import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, ArrowRight } from "lucide-react";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/animations/Reveal";
import StaggerGrid, { staggerItem } from "../components/animations/StaggerGrid";
import { motion } from "framer-motion";
import { blogPosts, blogCategories } from "../data/blogPosts";
import { images } from "../data/images";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function CarTips() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const featured = blogPosts.find((p) => p.featured);
  const rest = blogPosts.filter((p) => !p.featured);

  const filtered = useMemo(() => {
    return rest.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        query.trim() === "" ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [rest, query, category]);

  return (
    <>
      <PageHero
        eyebrow="Car Tips"
        title="Advice to Keep You Safely on the Road"
        description="Practical maintenance tips, diagnostics advice, and seasonal checklists from our technicians."
        image={images.speedometerCar}
        crumb="Car Tips"
      />

      <section className="bg-white py-10">
        <div className="container-px mx-auto max-w-7xl">
          {featured && (
            <Reveal>
              <Link
                to={`/car-tips/${featured.slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl bg-brand-navy shadow-xl lg:grid-cols-2"
              >
                <div className="relative h-64 overflow-hidden lg:h-full">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <span className="mb-3 inline-flex w-fit items-center rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
                    Featured &middot; {featured.category}
                  </span>
                  <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm text-white/70 sm:text-base">{featured.excerpt}</p>
                  <div className="mt-5 flex items-center gap-2 text-xs text-white/50">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(featured.date)}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-red">
                    Read Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-brand-light py-10">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 text-sm outline-none ring-brand-blue/30 focus:ring-2"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    category === cat
                      ? "bg-brand-blue text-white"
                      : "bg-white text-brand-navy hover:bg-brand-blue/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-16 text-center text-brand-muted">No articles match your search.</p>
          ) : (
            <StaggerGrid viewTrigger={false} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <motion.div key={post.slug} variants={staggerItem}>
                  <Link
                    to={`/car-tips/${post.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-brand-blue px-3 py-1 text-xs font-bold text-white">
                        {post.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold leading-snug text-brand-navy">{post.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-brand-muted line-clamp-3">{post.excerpt}</p>
                      <div className="mt-4 flex items-center justify-between text-xs text-brand-muted">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" /> {formatDate(post.date)}
                        </span>
                        <span className="font-bold text-brand-red group-hover:underline">Read More</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  );
}
