import { useState, useEffect, useRef, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X, Phone, ArrowRight, Heart, ChevronDown } from "lucide-react";
import clsx from "clsx";
import Logo from "../Logo";
import { useShop } from "../../context/shop-context";
import { collections } from "../../data/products";
import { site } from "../../data/site";
import { formatNaira } from "../../lib/format";

type NavItem = {
  to: string;
  label: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Men", to: "/shop/men" },
  { label: "Women", to: "/shop/women" },
  { label: "Native", to: "/shop/native" },
  { label: "Collections", to: "/collections" },
  { label: "Bespoke", to: "/bespoke" },
  { label: "Our Story", to: "/about" },
  { label: "Journal", to: "/journal" },
];

const SHOP_LINKS: NavItem[] = [
  { label: "Men", to: "/shop/men" },
  { label: "Women", to: "/shop/women" },
  { label: "Native", to: "/shop/native" },
  { label: "Bridal & Occasion", to: "/shop/occasion" },
  { label: "Accessories", to: "/shop/accessories" },
  { label: "Sale", to: "/shop/sale" },
];

const DESKTOP_LINKS: NavItem[] = [
  { label: "New in", to: "/shop/new" },
  { label: "Collections", to: "/collections" },
  { label: "Bespoke", to: "/bespoke" },
  { label: "Our story", to: "/about" },
  { label: "Journal", to: "/journal" },
];

const POPULAR_SEARCHES = ["Suit", "Gown", "Coat", "Knit"];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { count, wishlist } = useShop();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const initialRef = useRef(true);

  const solidNav = scrolled || location.pathname !== "/";

  // Update the navbar state based on scroll position.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu only when location changes after mount
  useEffect(() => {
    if (initialRef.current) {
      initialRef.current = false;
      return;
    }

    setOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Lock page scroll behind open overlays on small screens (<640px)
  useEffect(() => {
    const isMobile = window.innerWidth < 640;
    const locked = (open || searchOpen) && isMobile;

    document.body.style.overflow = locked ? "hidden" : "";

    // escape key closes overlays
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setSearchOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, searchOpen]);

  // Focus the search input once the slide-down transition has settled
  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(() => searchInputRef.current?.focus(), 350);
    return () => clearTimeout(t);
  }, [searchOpen]);

  function openMenu() {
    setSearchOpen(false);
    setOpen(true);
  }

  function openSearch() {
    setOpen(false);
    setSearchOpen(true);
  }

  function runSearch(term: string) {
    const q = term.trim();
    if (!q) return;
    setSearchOpen(false);
    setQuery("");
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runSearch(query);
  }

  const iconClass = clsx(
    "transition-all duration-300",
    solidNav ? "text-ink hover:text-royal" : "text-cream hover:text-gold-light",
  );

  const badgeClass =
    "absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-royal px-1 text-[10px] font-medium leading-none text-cream";

  return (
    <>
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-500",
        solidNav && "border-b border-ink/10 bg-cream/98 backdrop-blur"
      )}
    >
      {/* Announcement bar. Collapses once the page is scrolled. */}
      <div
        className={clsx(
          "overflow-hidden bg-royal text-cream transition-[max-height] duration-300",
          scrolled ? "max-h-0" : "max-h-9"
        )}
      >
        <p className="h-9 overflow-hidden whitespace-nowrap px-4 text-center text-[13px] leading-9">
          Free delivery over {formatNaira(site.freeShippingThreshold)}.
          <span className="hidden sm:inline"> Pay by bank transfer, or on delivery in Kano.</span>{" "}
          <Link to="/shipping-returns" className="underline underline-offset-4 hover:text-gold-light">
            Details
          </Link>
        </p>
      </div>

      <div className={clsx("transition-all duration-500", solidNav ? "py-1" : "py-3")}>
      <nav className="mx-auto flex max-w-350 items-center justify-between gap-6 px-6 py-3 lg:px-12">
         <div className="flex items-center gap-4 lg:hidden">
          <button
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={openMenu}
          >
            <Menu size={20} className={iconClass} strokeWidth={1.25}/>
          </button>

          <button
            aria-label="Open search"
            aria-expanded={searchOpen}
            aria-controls="search-overlay"
            onClick={openSearch}
            className="sm:hidden"
          >
            <Search size={19} className={iconClass} strokeWidth={1.25} />
          </button>
        </div>

        <Link to="/" aria-label="Stiche Royale home" className="flex flex-col items-center lg:items-start">
          <Logo tone={solidNav ? "dark" : "light"} />
          <span
            className={clsx(
              "mt-1 hidden h-4 text-[13px] transition-opacity duration-500 sm:block lg:hidden",
              solidNav ? "text-ink/40 opacity-100" : "text-cream/60 opacity-0"
            )}
          >
            Kano, Nigeria
          </span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-8 lg:flex">
          <li className="group relative">
            <Link
              to="/shop/women"
              className={clsx("inline-flex items-center gap-1 py-3 text-[14px] font-medium transition-colors", solidNav ? "text-ink hover:text-royal" : "text-cream hover:text-gold-light")}
            >
              Shop
              <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 w-170 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-[1fr_1.7fr] gap-8 border border-ink/10 bg-cream p-8 text-ink shadow-[0_30px_60px_-30px_rgb(26_15_38/0.5)]">
                <div>
                  <p className="text-[13px] text-ink/50">Shop by category</p>
                  <ul className="mt-4 space-y-3">
                    {SHOP_LINKS.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} className="text-[15px] text-ink transition-colors hover:text-royal">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {collections.slice(0, 2).map((c) => (
                    <Link key={c.id} to={`/collections/${c.slug}`} className="group/card block">
                      <div className="aspect-4/5 overflow-hidden bg-royal-deep">
                        <img
                          src={c.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                        />
                      </div>
                      <p className="mt-2 text-[14px] font-medium text-ink group-hover/card:text-royal">{c.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </li>

          {DESKTOP_LINKS.map((l) => {
            const active = location.pathname === l.to;
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "border-b py-1 text-[14px] font-medium transition-colors",
                    active ? "border-current" : "border-transparent",
                    solidNav ? "text-ink hover:text-royal" : "text-cream hover:text-gold-light"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-5 sm:gap-6">
          <button aria-label="Open search" onClick={openSearch} className="hidden sm:block">
            <Search size={18} strokeWidth={1.5} className={iconClass} />
          </button>

          <Link to="/account" aria-label="Account" className="hidden sm:block">
            <User size={18} strokeWidth={1.5} className={iconClass} />
          </Link>

          <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`} className="relative">
            <Heart size={18} strokeWidth={1.5} className={iconClass} />
            {wishlist.length > 0 && <span className={badgeClass}>{wishlist.length}</span>}
          </Link>

          <Link to="/cart" aria-label={`Shopping bag, ${count} items`} className="relative">
            <ShoppingBag size={18} strokeWidth={1.5} className={iconClass} />
            {count > 0 && <span className={badgeClass}>{count}</span>}
          </Link>
        </div>
      </nav>
      </div>
    </header>

    {/* Dimmed backdrop */}
    <div
      aria-hidden="true"
      onClick={() => setOpen(false)}
      className={clsx(
        "fixed inset-0 z-40 bg-onyx/50 backdrop-blur-[3px] transition-opacity duration-500 ease-out",
        open ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    />

    <div
      id="main-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      className={clsx(
        "fixed inset-y-0 left-0 z-50 w-full overflow-hidden bg-onyx transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-120",
        open
          ? "translate-x-0"
          : "pointer-events-none -translate-x-full"
      )}
    >
      {/* Background layer */}
      <div className="grain-overlay" />
      <img
        src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=60"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.16]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-royal-deep/50 via-onyx/90 to-onyx" />

      {/* Content */}
      <div className="relative flex h-full flex-col">
        <div
          className={clsx(
            "flex shrink-0 items-center justify-between border-b border-cream/10 px-6 py-6 transition-all duration-500 ease-out",
            open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          )}
          style={{ transitionDelay: open ? "80ms" : "0ms" }}
        >
          <Logo tone="light" className="[&_span:last-child]:text-xl" />
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors duration-300 hover:border-gold-light"
          >
            <X
              size={16}
              className="text-cream transition-transform duration-300 group-hover:rotate-90"
              strokeWidth={1.25}
            />
          </button>
        </div>

        {/* Nav links */}
        <nav className="my-auto flex flex-col gap-1 overflow-y-auto px-8 py-4">
          {NAV_ITEMS.map((link, i) => {
            const active = location.pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                style={{ transitionDelay: open ? `${i * 50 + 120}ms` : "0ms" }}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "group flex items-center justify-between border-b py-4 transition-all duration-500",
                  open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0",
                  active ? "border-gold-light/40" : "border-cream/10"
                )}
              >
                <span
                  className={clsx(
                    "font-display text-2xl font-light tracking-[0.14em] transition-all duration-300 sm:text-3xl",
                    active
                      ? "text-gold-light"
                      : "text-cream group-hover:translate-x-2 group-hover:text-gold-light"
                  )}
                >
                  {link.label}
                </span>

                <span
                  className={clsx(
                    "transition-all duration-300",
                    active
                      ? "translate-x-0 opacity-100"
                      : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  )}
                >
                  <ArrowRight size={20} className="text-gold-light"/>
                </span>
              </Link>
            );
          })}
        </nav>

        <div
          className={clsx(
            "flex shrink-0 justify-between gap-8 border-t border-cream/10 px-6 py-6 transition-all duration-500 ease-out",
            open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          )}
          style={{ transitionDelay: open ? "420ms" : "0ms" }}
        >
          <Link
            to="/account"
            className="flex items-center gap-2 text-[13px] text-cream/70 transition-colors hover:text-gold-light"
          >
            <User size={15} strokeWidth={1.25} />
            Account
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2 text-[13px] text-cream/70 transition-colors hover:text-gold-light"
          >
            <Phone size={15} strokeWidth={1.25} />
            Contact
          </Link>
        </div>
      </div>
    </div>

    {/* Search overlay - slides down from the top */}
    <div
      aria-hidden="true"
      onClick={() => setSearchOpen(false)}
      className={clsx(
        "fixed inset-0 z-40 bg-onyx/50 backdrop-blur-[2px] transition-opacity duration-500 ease-out",
        searchOpen ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    />
    <div
      id="search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className={clsx(
        "fixed inset-x-0 top-0 z-50 bg-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        searchOpen ? "translate-y-0" : "pointer-events-none -translate-y-full"
      )}
    >
      <div className="mx-auto max-w-350 px-6 py-6 lg:px-12">
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-ink/50">
            Search
          </span>
          <button
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition-colors duration-300 hover:border-ink"
          >
            <X
              size={16}
              className="text-ink transition-transform duration-300 group-hover:rotate-90"
              strokeWidth={1.25}
            />
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} role="search" className="mt-6 flex items-center gap-3 border-b border-ink/20 pb-3">
          <Search size={18} strokeWidth={1.25} className="text-ink/40" />
          <label htmlFor="site-search" className="sr-only">Search products and collections</label>
          <input
            id="site-search"
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, collections..."
            className="w-full bg-transparent font-display text-xl placeholder:text-ink/30 focus:outline-none"
          />
          <button type="submit" className="text-[13px] text-royal">
            Search
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-[13px] text-ink/40">
            Popular
          </span>
          {POPULAR_SEARCHES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => runSearch(item)}
              className="border border-ink/15 px-3 py-1 text-[12px] text-ink/70 transition-colors hover:border-royal hover:text-royal"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
