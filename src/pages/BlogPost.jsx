import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Reveal from "../components/animations/Reveal";
import Button from "../components/common/Button";
import { getPostBySlug, getRelatedPosts } from "../data/blogPosts";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!post) {
    return <Navigate to="/car-tips" replace />;
  }

  const related = getRelatedPosts(post);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-navy py-10 sm:py-14">
        <img
          src={post.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/70 to-brand-navy/60" />

        <div className="container-px relative mx-auto max-w-4xl">
          <Link
            to="/car-tips"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Car Tips
          </Link>
          <span className="mb-3 inline-flex items-center rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
            {post.category}
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">{post.title}</h1>
          <div className="mt-5 flex items-center gap-5 text-sm text-white/60">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" /> {post.author}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <div className="container-px mx-auto max-w-4xl">
          <Reveal>
            <img
              src={post.image}
              alt={post.title}
              className="mb-10 h-[320px] w-full rounded-2xl object-cover sm:h-[420px]"
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-brand-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-brand-light p-8 text-center">
            <h3 className="text-xl font-bold text-brand-navy">Need this issue checked out?</h3>
            <Button to="/appointments" variant="secondary">
              Book an Appointment
            </Button>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-brand-light py-10">
          <div className="container-px mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-brand-navy">Related Articles</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/car-tips/${r.slug}`}
                  className="group overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-black/5 transition-shadow hover:shadow-lg"
                >
                  <img src={r.image} alt={r.title} className="h-32 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-brand-navy group-hover:text-brand-blue">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
