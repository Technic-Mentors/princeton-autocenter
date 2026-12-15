import { Link } from "react-router-dom";
import { Headphones, PlayCircle } from "lucide-react";
import Reveal from "../animations/Reveal";
import { DiagonalAccent } from "../common/Decorative";
import { podcastInfo, podcastEpisodes } from "../../data/podcastEpisodes";

export default function PodcastTeaser() {
  const latestEpisode = podcastEpisodes[0];

  return (
    <section className="relative overflow-hidden bg-brand-navy py-12 sm:py-16">
      <DiagonalAccent className="-right-20 -bottom-20 opacity-30" />

      <div className="container-px relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-5 lg:items-center">
        <Reveal className="lg:col-span-3">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
            <span className="h-[2px] w-8 bg-brand-red" />
            Our Podcast
          </span>
          <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            {podcastInfo.showName}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/70 sm:text-base">{podcastInfo.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a
              href={podcastInfo.spotifySearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#1DB954]/30 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <PlayCircle className="h-4 w-4" /> Listen on Spotify
            </a>
            <Link to="/podcast" className="text-sm font-bold text-white/70 hover:text-white">
              Browse All Episodes &rarr;
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-white">
                <Headphones className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wide text-white/50">Latest Episode</span>
            </div>
            <h3 className="mt-3 text-base font-bold text-white">{latestEpisode.title}</h3>
            <p className="mt-1.5 text-sm text-white/60">{latestEpisode.description}</p>
            <span className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
              {latestEpisode.duration}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
