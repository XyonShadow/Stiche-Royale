import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import TrustStrip from "../components/TrustStrip";
import FeaturedCollections from "../components/FeaturedCollections";
import NewArrivals from "../components/NewArrivals";
import PromoBanner from "../components/PromoBanner";
import BestSellers from "../components/BestSellers";
import BrandStory from "../components/BrandStory";
import Newsletter from "../components/Newsletter";
import HomeFAQ from "../components/HomeFAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <NewArrivals />
      <BestSellers />
      <BrandStory />
      <TrustStrip />
      <PromoBanner />
      <FeaturedCollections />
      <HomeFAQ />
      <Newsletter />
    </>
  );
}
