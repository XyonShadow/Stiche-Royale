import Hero from "../components/Hero";
import CategoryGrid from "../components/CategoryGrid";
import FeaturedCollections from "../components/FeaturedCollections";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedCollections />
    </>
  );
}