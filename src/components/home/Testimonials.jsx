import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Star } from "lucide-react";
import Reveal from "../animations/Reveal";
import { businessInfo } from "../../data/businessInfo";

const reviews = [
  {
    name: "William Rao",
    time: "3 months ago",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjWKRbRmCstfLSwRq9JSOhmGPsmpQYB7u-SBNszDyWzjetSNEas=w54-h54-p-rp-mo-br100",
    text: "They repaired two nail holes for a fair price, and I was back on the road in about 15 minutes.",
    url: "https://maps.app.goo.gl/9nG4FgYLHBSumzhR6",
  },
  {
    name: "Diana Roach",
    time: "2 weeks ago",
    image: "https://lh3.googleusercontent.com/a/ACg8ocJbNbL5njV0E4sHBS0jT3YAgIqaIZHZ-GU40HmQOoDZPTb03UM=w54-h54-p-rp-mo-br100",
    text: "They got my brakes fixed quickly, explained the work, and returned my van the same day. Fair price and great service.",
    url: "https://maps.app.goo.gl/7UkAz4aUyBoUjUUAA",
  },
  {
    name: "dheeraj salhotra",
    time: "2 weeks ago",
    image: "https://lh3.googleusercontent.com/a/ACg8ocJLUsffQXtk1e9lY_FbzON1ZsdM1RxYy5myyuqq5vTu1GsdBw=w54-h54-p-rp-mo-br100",
    text: "I've used this shop for over 10 years. The technicians are experienced and professional, and the service is great value.",
    url: "https://maps.app.goo.gl/c4cQ9m7jMrrdAMRcA",
  },
  {
    name: "tarnished",
    time: "2 months ago",
    image: "https://lh3.googleusercontent.com/a/ACg8ocLJfr6ZdmO8Pff4R7TpgWapzl7mIb0trif0mP2iKu-PtC7Xcg=w54-h54-p-rp-mo-br100",
    text: "They diagnosed my car quickly, explained the work, and had it back on the road ahead of schedule. Honest team and fair pricing.",
    url: "https://maps.app.goo.gl/woyZqRZuhWyXNLz98",
  },
  {
    name: "Kiril Balev",
    time: "1 week ago",
    image: "https://lh3.googleusercontent.com/a/ACg8ocLQV_IpX8CFJpN2Q8uAS3zpTOk3jMukX-FSjggWJsfCPgg4ZQ=w54-h54-p-rp-mo-br100",
    text: "The technicians are professional, and I always return here for repairs and maintenance.",
    url: "https://maps.app.goo.gl/ndTCh9ZtnkLN9Qpd8",
  },
  {
    name: "Zoomar Baghri",
    time: "2 months ago",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjXirSYQv3ocSxBBD7XF-S9no4WfXuUCnYQuvs7ZZBhwm95Cs7Y=w54-h54-p-rp-mo-br100",
    text: "The maintenance was fast, pricing was fair, and the team was clear about what my car needed.",
    url: "https://maps.app.goo.gl/pUBrXtUiK6hfv98XA",
  },
];

const googleVideos = [
  {
    url: "https://maps.app.goo.gl/QTVyAN9S2fNSCP7x9",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5U74lKQoi0K-UVqShP7MbuKEJRjs7Hc7vgaG6GVbZCTfyK_NE3_RO7f7CmrbYKgVqudz2qVhmk5jyqExYYMF8vOe7bzI4seZel4xS7swKTGbdbFgZ-wrmn3SZRTjSH8n2O9BXYm4zU3hI=w224-h398-k-no",
  },
  {
    url: "https://maps.app.goo.gl/ubLaAaNQ6tUPgNFj7",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6FQTueAnHtkbENbr0gftJBQtPOwc4LVRYGBANIZ4UpPOGvRJowAwhy7KRjnBDni2GqahRrZBV4Bb12cvA-gPvLZT70h_zz9_0go24JQWoda-SwqKTf-blPEqgv26j7RdqFvgZu7S-lDkY=w203-h360-k-no",
  },
  {
    url: "https://maps.app.goo.gl/HrM4LksLL8cFkr5K6",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7PAAtbfuMjnINR0jihRfopA25UwSpplc7WmCl8S-_0yv45h1Mk1NPDrSu6Rbxp3VY1Ge7ZngjIEyBdh4ZPcdGkrtHNuHx-fFk9yc-vHU9FI3xbiDwrJehAl0zdFaC5iV-TNxCvU9gbEy0=w203-h360-k-no",
  },
  {
    url: "https://maps.app.goo.gl/ELyoUKvM99QPMaxt6",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5zdxKUEjKuv6clbcVbPzYOCrG1oN75BM5B5N5vHKHaecfXyraPZ38wRXtbB_UXiPWrwie2sW5yIjfAo-VePWmZZ8c4gSlzSLI3NeFLOABHmGq3x2vAKR0WLdtJ_TWEwPzY0_kT0ur7hg=w203-h360-k-no",
  },
  {
    url: "https://maps.app.goo.gl/zJEYQi5zb4DweM3e9",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4mF-1Eu6crzACY6Bt3Kzm8epasRnfXixO9YmuE_ySV9xTlg3Fo7iFf4jd7S31CK6gSUEBFhMtx3uQ7ARBEYC4trMLLX_1O6rzhdKarMHLbvNTkdlxBXrcKOF2cdau5u8855sAWJYXGBOqF=w203-h360-k-no",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const activeReview = reviews[activeIndex];
  const previousReview = reviews[(activeIndex - 1 + reviews.length) % reviews.length];
  const nextReview = reviews[(activeIndex + 1) % reviews.length];
  const activeVideo = googleVideos[activeVideoIndex];
  const previousVideo = googleVideos[(activeVideoIndex - 1 + googleVideos.length) % googleVideos.length];
  const nextVideo = googleVideos[(activeVideoIndex + 1) % googleVideos.length];

  useEffect(() => {
    if (reviewsPaused) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [reviewsPaused]);

  function showPreviousReview() {
    setActiveIndex((index) => (index - 1 + reviews.length) % reviews.length);
  }

  function showNextReview() {
    setActiveIndex((index) => (index + 1) % reviews.length);
  }

  function handleReviewKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPreviousReview();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextReview();
    }
  }

  return (
    <section className="relative overflow-hidden bg-brand-light py-12 sm:py-16">
      <div className="container-px relative mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-8 bg-brand-red" />
              Customer Reviews
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              See What Our Customers Say
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-brand-muted sm:text-base">
              Read feedback from customers who visited Princeton Auto Center.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-5xl">
          <div
            role="region"
            aria-label="Customer reviews"
            aria-roledescription="carousel"
            aria-keyshortcuts="ArrowLeft ArrowRight"
            tabIndex={0}
            onMouseEnter={() => setReviewsPaused(true)}
            onTouchStart={() => setReviewsPaused(true)}
            onFocusCapture={() => setReviewsPaused(true)}
            onKeyDown={handleReviewKeyDown}
          >
            <div className="relative min-h-[260px] sm:min-h-[280px]">
              <article
                aria-hidden="true"
                className="absolute left-0 top-1/2 z-0 flex h-[200px] w-[37%] -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-brand-navy/10 bg-white p-5 text-left opacity-50 blur-[2px] sm:h-[220px]"
              >
                <ReviewCardContent review={previousReview} showGoogleLink={false} />
              </article>
              <article
                aria-hidden="true"
                className="absolute right-0 top-1/2 z-0 flex h-[200px] w-[37%] -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-brand-navy/10 bg-white p-5 text-left opacity-50 blur-[2px] sm:h-[220px]"
              >
                <ReviewCardContent review={nextReview} showGoogleLink={false} />
              </article>

              <button
                type="button"
                onClick={showPreviousReview}
                aria-label="Previous review"
                className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-brand-navy/15 bg-white p-2 text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="absolute inset-x-10 top-1/2 z-20 -translate-y-1/2 sm:inset-x-[19%]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={activeReview.url}
                    initial={{ opacity: 0, y: 0, scale: 0.96 }}
                    animate={{ opacity: 1, y: -10, scale: 1 }}
                    exit={{ opacity: 0, y: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    aria-live={reviewsPaused ? "polite" : "off"}
                    aria-atomic="true"
                    className="flex flex-col rounded-xl border border-brand-blue/20 bg-white p-4 text-left shadow-2xl shadow-brand-navy/15 sm:p-5"
                  >
                    <ReviewCardContent review={activeReview} />
                  </motion.article>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={showNextReview}
                aria-label="Next review"
                className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-brand-navy/15 bg-white p-2 text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="flex justify-center gap-2">
                {reviews.map((review, index) => (
                  <button
                    key={review.url}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show review ${index + 1}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 ${
                      index === activeIndex ? "w-6 bg-brand-blue" : "w-2 bg-brand-navy/25"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setReviewsPaused((paused) => !paused)}
                aria-label={reviewsPaused ? "Play automatic review rotation" : "Pause automatic review rotation"}
                className="rounded-full border border-brand-navy/15 bg-white p-2 text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                {reviewsPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-7 text-center">
          <a
            href={businessInfo.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-blue/20 transition-colors hover:bg-brand-blue-dark"
          >
            <Star className="h-4 w-4 fill-current" />
            Read All Google Reviews
            <ExternalLink className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={0.2} className="mx-auto mt-12 max-w-5xl">
          <div className="mb-6 text-center">
            <span className="mb-2 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="h-[2px] w-8 bg-brand-red" />
              Real Shop Videos
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              See Princeton Auto Center in Action
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-brand-muted sm:text-base">
              Watch our videos on Google Maps.
            </p>
          </div>

          <div
            className="relative h-[390px] sm:h-[450px] md:h-[490px]"
            aria-label="Princeton Auto Center videos"
            aria-roledescription="carousel"
          >
            <div
              aria-hidden="true"
              className="absolute left-[5%] top-1/2 z-0 hidden h-[310px] aspect-[9/16] -translate-y-1/2 overflow-hidden rounded-2xl opacity-50 blur-[3px] sm:block md:left-[18%] md:h-[360px]"
            >
              <VideoPreview video={previousVideo} />
            </div>
            <div
              aria-hidden="true"
              className="absolute right-[5%] top-1/2 z-0 hidden h-[310px] aspect-[9/16] -translate-y-1/2 overflow-hidden rounded-2xl opacity-50 blur-[3px] sm:block md:right-[18%] md:h-[360px]"
            >
              <VideoPreview video={nextVideo} />
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveVideoIndex((index) => (index - 1 + googleVideos.length) % googleVideos.length)
              }
              aria-label="Previous video"
              className="absolute left-[calc(50%-130px)] top-1/2 z-40 -translate-y-1/2 rounded-full border border-brand-navy/15 bg-white p-2 text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue sm:left-[calc(50%-145px)] md:left-[calc(50%-160px)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <a
              href={activeVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch video ${activeVideoIndex + 1} on Google Maps`}
              className="absolute left-1/2 top-1/2 z-20 h-[360px] max-h-[94%] aspect-[9/16] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-brand-blue/20 bg-brand-navy shadow-2xl shadow-brand-navy/20 transition-transform hover:scale-[1.02] sm:h-[410px] md:h-[440px]"
            >
              <VideoPreview video={activeVideo} />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-4 pt-12 text-left text-white">
                <span className="text-sm font-bold">Watch on Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </div>
            </a>

            <button
              type="button"
              onClick={() => setActiveVideoIndex((index) => (index + 1) % googleVideos.length)}
              aria-label="Next video"
              className="absolute right-[calc(50%-130px)] top-1/2 z-40 -translate-y-1/2 rounded-full border border-brand-navy/15 bg-white p-2 text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue sm:right-[calc(50%-145px)] md:right-[calc(50%-160px)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {googleVideos.map((video, index) => (
              <button
                key={video.url}
                type="button"
                onClick={() => setActiveVideoIndex(index)}
                aria-label={`Show video ${index + 1}`}
                aria-current={index === activeVideoIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === activeVideoIndex ? "w-6 bg-brand-blue" : "w-2 bg-brand-navy/25"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VideoPreview({ video }) {
  return (
    <>
      <img
        src={video.thumbnail}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand-blue shadow-lg">
          <Play className="ml-1 h-6 w-6 fill-current" />
        </span>
      </div>
    </>
  );
}

function ReviewCardContent({ review, showGoogleLink = true }) {
  return (
    <>
      <div className="mb-3 flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} className="h-4 w-4 shrink-0 fill-current" />
        ))}
      </div>
      <p className={`text-sm leading-relaxed text-brand-navy ${showGoogleLink ? "" : "line-clamp-3"}`}>
        {review.text}
      </p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-navy/10 pt-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={review.image}
            alt=""
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-brand-navy">{review.name}</p>
            <p className="text-xs text-brand-muted">{review.time}</p>
          </div>
        </div>
        {showGoogleLink && (
          <a
            href={review.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read ${review.name}'s review on Google`}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-blue hover:text-brand-blue-dark"
          >
            Google <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </>
  );
}
