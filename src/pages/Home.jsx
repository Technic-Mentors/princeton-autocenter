import Hero from "../components/home/Hero";
import TrustStrip from "../components/home/TrustStrip";
import AboutServices from "../components/home/AboutServices";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import CarTipsPreview from "../components/home/CarTipsPreview";
import PodcastTeaser from "../components/home/PodcastTeaser";
import FaqSection from "../components/home/FaqSection";
import GalleryCta from "../components/home/GalleryCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutServices />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CarTipsPreview />
      <PodcastTeaser />
      <FaqSection />
      <GalleryCta />
    </>
  );
}
