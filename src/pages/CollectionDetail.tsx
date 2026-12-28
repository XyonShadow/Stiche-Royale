import { useParams } from "react-router-dom";
import { PackageOpen } from "lucide-react";
import { getCollection, products } from "../data/products";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import EmptyState from "../components/EmptyState";
import NotFound from "./NotFound";

function Inner({ slug }: { slug: string }) {
  const collection = getCollection(slug)!;
  usePageTitle(collection.name);
  const items = products.filter((p) => p.collection === slug);

  return (
    <>
      <PageHero
        eyebrow="Collection"
        title={collection.name}
        description={collection.description}
        crumbs={[{ label: "Collections", to: "/collections" }, { label: collection.name }]}
      />
      <div className="mx-auto max-w-400 px-5 pb-20 md:px-8 xl:px-16">
        {items.length === 0 ? (
          <EmptyState
            icon={<PackageOpen size={36} strokeWidth={1.25} />}
            title="Pieces arriving soon"
            message="This collection is being finished. Check back shortly."
            actionLabel="See all collections"
            actionTo="/collections"
          />
        ) : (
          <ProductGrid products={items} />
        )}
      </div>
    </>
  );
}

export default function CollectionDetail() {
  const { slug = "" } = useParams();
  if (!getCollection(slug)) return <NotFound />;
  return <Inner slug={slug} />;
}
