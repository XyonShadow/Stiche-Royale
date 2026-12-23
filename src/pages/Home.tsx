import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import CategoryGrid from "../components/CategoryGrid";
import FeaturedCollections from "../components/FeaturedCollections";
import NewArrivals from "../components/NewArrivals";
import PromoBanner from "../components/PromoBanner";
import BestSellers from "../components/BestSellers";
import BrandStory from "../components/BrandStory";
import Testimonials from "../components/Testimonials";
import InstagramGallery from "../components/InstagramGallery";
import Newsletter from "../components/Newsletter";
import NativeBanner from "../components/NativeBanner";
import HomeFAQ from "../components/HomeFAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryGrid />
      <FeaturedCollections />
      <NativeBanner />
      <NewArrivals />
      <PromoBanner />
      <BestSellers />
      <BrandStory />
      <Testimonials />
      <InstagramGallery />
      <HomeFAQ />
      <Newsletter />
    </>
  );
}