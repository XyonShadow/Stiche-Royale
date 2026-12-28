import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import { searchProducts } from "../data/products";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import EmptyState from "../components/EmptyState";

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const [draft, setDraft] = useState(q);

  usePageTitle(q ? `Search: ${q}` : "Search");

  const results = searchProducts(q);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const term = draft.trim();
    setParams(term ? { q: term } : {});
  }

  return (
    <>
      <PageHero
        eyebrow="Search"
        title={q ? `Results for "${q}"` : "Search the collection"}
        crumbs={[{ label: "Search" }]}
      >
        <form onSubmit={submit} role="search" className="mt-8 flex max-w-xl gap-3">
          <label htmlFor="search-page-input" className="sr-only">Search</label>
          <input
            id="search-page-input"
            type="search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Try &quot;suit&quot; or &quot;gown&quot;"
            className="field"
          />
          <button type="submit" className="btn-primary shrink-0 px-6">
            <SearchIcon size={16} />
            <span className="sr-only sm:not-sr-only">Search</span>
          </button>
        </form>
      </PageHero>

      <div className="mx-auto max-w-400 px-5 pb-20 md:px-8 xl:px-16">
        {!q ? (
          <p className="text-center text-[15px] text-ink/60">
            Type a product, category or occasion to get started, or{" "}
            <Link to="/collections" className="text-royal underline underline-offset-4">browse collections</Link>.
          </p>
        ) : results.length === 0 ? (
          <EmptyState
            icon={<SearchIcon size={36} strokeWidth={1.25} />}
            title="No matches"
            message={`We couldn't find anything for "${q}". Try a different word, or browse by category.`}
            actionLabel="Browse new arrivals"
            actionTo="/shop/new"
          />
        ) : (
          <>
            <p className="mb-8 text-[13px] text-ink/55">
              {results.length} {results.length === 1 ? "result" : "results"}
            </p>
            <ProductGrid products={results} />
          </>
        )}
      </div>
    </>
  );
}
