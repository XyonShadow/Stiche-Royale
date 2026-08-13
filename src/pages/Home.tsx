import Hero from "../components/Hero";
import CategoryGrid from "../components/CategoryGrid";
import FeaturedCollections from "../components/FeaturedCollections";
import NewArrivals from "../components/NewArrivals";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedCollections />
      <NewArrivals />
    </>
  );
}