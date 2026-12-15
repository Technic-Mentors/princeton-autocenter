import { Headphones, Mic, PlayCircle } from "lucide-react";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/animations/Reveal";
import StaggerGrid, { staggerItem } from "../components/animations/StaggerGrid";
import { motion } from "framer-motion";
import { podcastInfo, podcastEpisodes } from "../data/podcastEpisodes";
import { images } from "../data/images";

export default function Podcast() {
  return (
    <>
      <PageHero
        eyebrow="Our Podcast"
        title={podcastInfo.showName}
        description={podcastInfo.description}
        image={images.autoIllustration}
        crumb="Our Podcast"
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="container-px mx-auto max-w-5xl">
          <Reveal className="flex flex-col items-center gap-5 rounded-3xl bg-brand-navy p-10 text-center sm:p-14">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/30">
              <Headphones className="h-7 w-7" />
            </span>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Listen on Spotify</h2>
            <p className="max-w-xl text-sm text-white/70 sm:text-base">
              Catch every episode of the {podcastInfo.showName} on Spotify — search
              for us or tap below to find the show.
            </p>
            <a
              href={podcastInfo.spotifySearchUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#1DB954]/30 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <PlayCircle className="h-5 w-5" /> Find Us on Spotify
            </a>
          </Reveal>

          <div className="mt-16">
            <Reveal className="flex items-center gap-3">
              <Mic className="h-6 w-6 text-brand-red" />
              <h2 className="text-2xl font-bold text-brand-navy">Recent Episodes</h2>
            </Reveal>

            <StaggerGrid className="mt-8 flex flex-col gap-4">
              {podcastEpisodes.map((ep) => (
                <motion.div
                  key={ep.id}
                  variants={staggerItem}
                  className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-brand-light p-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-bold text-brand-navy">{ep.title}</h3>
                    <p className="mt-1 text-sm text-brand-muted">{ep.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-navy">
                    {ep.duration}
                  </span>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>
    </>
  );
}
