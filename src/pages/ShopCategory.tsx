import { useMemo, useState } from "react";
import { Navigate, useParams, Link } from "react-router-dom";
import { PackageOpen } from "lucide-react";
import { products, saleProducts, bestSellers, newArrivals, type Product } from "../data/products";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import EmptyState from "../components/EmptyState";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFound from "./NotFound";

type Section = {
  title: string;
  description: string;
  items: Product[];
  emptyMessage: string;
};

const bySection = (s: Product["section"]) => products.filter((p) => p.section === s);

const SECTIONS: Record<string, Section> = {
  men: {
    title: "Men",
    description: "Refined tailoring and considered pieces made for the modern wardrobe.",
    items: bySection("men"),
    emptyMessage: "Menswear is being added. Check back soon or ask us about a bespoke piece.",
  },
  women: {
    title: "Women",
    description: "Elegant pieces designed with thoughtful detail and effortless character.",
    items: bySection("women"),
    emptyMessage: "Womenswear is being added. Check back soon or ask us about a bespoke piece.",
  },
  native: {
    title: "Native",
    description: "Heritage silhouettes, tailored with intention for every occasion.",
    items: bySection("native"),
    emptyMessage: "Our native wear pieces are on their way. In the meantime, we can make yours to order.",
  },
  occasion: {
    title: "Bridal & Occasion",
    description: "Thoughtfully made pieces for weddings, celebrations, and unforgettable occasions.",
    items: bySection("occasion"),
    emptyMessage: "Occasion pieces are being added. Reach out and we'll help you find the right look.",
  },
  accessories: {
    title: "Accessories",
    description: "The finishing details that complete the look.",
    items: bySection("accessories"),
    emptyMessage: "Accessories are coming soon.",
  },
  new: {
    title: "New Arrivals",
    description: "The latest pieces to arrive at Stiche Royale.",
    items: newArrivals,
    emptyMessage: "Nothing new this week. Subscribe below to hear first when we drop something.",
  },
  "best-sellers": {
    title: "Best Sellers",
    description: "The pieces our clients come back for.",
    items: bestSellers,
    emptyMessage: "Best sellers will appear here as orders come in.",
  },
  sale: {
    title: "Sale",
    description: "Selected pieces at special prices while stock lasts.",
    items: saleProducts,
    emptyMessage: "There's no sale on right now. Subscribe to our newsletter and we'll let you know when there is.",
  },
};

const ALIASES: Record<string, string> = {
  bridal: "occasion",
  "bridal-occasion": "occasion",
  "new-arrivals": "new",
};

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

function Listing({ section }: { section: Section }) {
  usePageTitle(section.title);

  const [sort, setSort] = useState<SortKey>("featured");
  const [sub, setSub] = useState<string>("All");

  // Sub-categories come from the part after "Men - " in each product's category label.
  const subs = useMemo(() => {
    const set = new Set(section.items.map((p) => p.category.split(" - ")[1]).filter(Boolean));
    return ["All", ...set];
  }, [section.items]);

  const visible = useMemo(() => {
    const filtered = sub === "All" ? section.items : section.items.filter((p) => p.category.split(" - ")[1] === sub);
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [section.items, sub, sort]);

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title={section.title}
        description={section.description}
        crumbs={[{ label: "Shop" }, { label: section.title }]}
      />

      <div className="mx-auto max-w-350 px-6 py-14 lg:px-12">
        {section.items.length === 0 ? (
          <EmptyState
            icon={<PackageOpen size={36} strokeWidth={1.25} />}
            title="Coming soon"
            message={section.emptyMessage}
            actionLabel="Browse all collections"
            actionTo="/collections"
          />
        ) : (
          <>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
                {subs.length > 2 &&
                  subs.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={sub === s}
                      onClick={() => setSub(s)}
                      className={
                        sub === s
                          ? "border border-royal bg-royal px-4 py-1.5 text-[12px] text-cream"
                          : "border border-ink/20 px-4 py-1.5 text-[12px] text-ink/70 transition-colors hover:border-royal hover:text-royal"
                      }
                    >
                      {s}
                    </button>
                  ))}
                {subs.length <= 2 && (
                  <p className="text-[13px] text-ink/55">
                    {visible.length} {visible.length === 1 ? "piece" : "pieces"}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                {subs.length > 2 && (
                  <p className="hidden text-[13px] text-ink/55 sm:block">
                    {visible.length} {visible.length === 1 ? "piece" : "pieces"}
                  </p>
                )}
                <label htmlFor="sort" className="sr-only">Sort products</label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="field w-auto py-2 pr-8 text-[13px]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
            </div>

            <ProductGrid products={visible} />

            <p className="mt-16 text-center text-[13px] text-ink/50">
              Can&rsquo;t find what you&rsquo;re looking for?{" "}
              <Link to="/bespoke" className="text-royal underline underline-offset-4">
                Ask about a bespoke piece
              </Link>
              .
            </p>
          </>
        )}
      </div>
    </>
  );
}

export default function ShopCategory() {
  const { slug = "" } = useParams();

  if (slug === "collections") return <Navigate to="/collections" replace />;
  if (slug === "custom") return <Navigate to="/bespoke" replace />;

  const key = ALIASES[slug] ?? slug;
  const section = SECTIONS[key];

  if (!section) return <NotFound />;
  return <Listing key={key} section={section} />;
}
