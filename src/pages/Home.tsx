import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import CategoryGrid from "../components/CategoryGrid";
import FeaturedCollections from "../components/FeaturedCollections";
import NewArrivals from "../components/NewArrivals";
import PromoBanner from "../components/PromoBanner";
import BestSellers from "../components/BestSellers";
import Newsletter from "../components/Newsletter";
import NativeBanner from "../components/NativeBanner";
import HomeFAQ from "../components/HomeFAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <NewArrivals />
      <NativeBanner />
      <BestSellers />
      <CategoryGrid />
      <PromoBanner />
      <FeaturedCollections />
      <HomeFAQ />
      <Newsletter />
    </>
  );
}
