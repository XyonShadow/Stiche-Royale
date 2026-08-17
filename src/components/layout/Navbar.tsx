import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X, Phone, ArrowRight } from "lucide-react";
import clsx from "clsx";

type NavItem = {
  to: string;
  label: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Men", to: "/shop/men" },
  { label: "Women", to: "/shop/women" },
  { label: "Collections", to: "/shop/collections" },
  { label: "Our Story", to: "/about" },
  { label: "Journal", to: "/journal" },
];

const POPULAR_SEARCHES = ["Native", "Surprise", "Ankara", "Bridal"];

export default function Navbar() {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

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

  return (
    <>
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        solidNav ? "border-b border-ink/10 bg-cream/98 py-4 backdrop-blur" : "bg-transparent py-6"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
         <div className="flex items-center gap-4">
          <button
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="toggle-menu"
            onClick={openMenu}
          >
            <Menu size={20} className={solidNav ? "text-ink hover:text-gold/40" : "text-cream hover:text-clay/80"} strokeWidth={1.25}/>
          </button>

          <button
            aria-label="Open search"
            aria-expanded={searchOpen}
            aria-controls="search-overlay"
            onClick={openSearch}
            className="sm:hidden"
          >
            <Search
              size={19}
              className={solidNav ? "text-ink" : "text-cream"}
              strokeWidth={1.25}
            />
          </button>
        </div>

        <Link to="/" className="flex flex-col items-center">
          <span
            className={clsx(
              "font-display text-[26px] font-light tracking-[0.2em] transition-colors duration-300",
              solidNav ? "text-ink" : "text-cream"
            )}
          >
            STICHE ROYALE
          </span>
          <span 
            className={clsx(
              "mt-1 h-3 text-[9px] uppercase tracking-widest2 transition-opacity duration-500",
              solidNav ? "text-ink/40" : "text-cream/60", solidNav ? "opacity-100" : "opacity-0"
            )}
          >
            Kano &mdash; Nigeria 
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <button aria-label="Open search" onClick={openSearch} className="hidden sm:block">
            <Search size={18} strokeWidth={1.5} className={clsx(
              "transition-all duration-300 group-hover:scale-110",
              solidNav ? "text-ink hover:text-gold/40" : "text-cream hover:text-clay/80"
            )} />
          </button>

          <button aria-label="Account">
            <User size={18} strokeWidth={1.5} className={clsx(
              "transition-all duration-300 group-hover:scale-110",
              solidNav ? "text-ink hover:text-gold/40" : "text-cream hover:text-clay/80"
            )} />
          </button>

          <button
            aria-label={"Shopping bag"}
            className="flex items-center gap-1.5"
          >
            <ShoppingBag size={18} strokeWidth={1.5} className={clsx(
              "transition-all duration-300 group-hover:scale-110",
              solidNav ? "text-ink hover:text-gold/40" : "text-cream hover:text-clay/80"
            )} />
          </button>
        </div>
      </nav>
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
      <div className="absolute inset-0 bg-linear-to-b from-onyx/40 via-onyx/90 to-onyx" />

      {/* Content */}
      <div className="relative flex h-full flex-col">
        <div
          className={clsx(
            "flex shrink-0 items-center justify-between border-b border-cream/10 px-6 py-6 transition-all duration-500 ease-out",
            open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          )}
          style={{ transitionDelay: open ? "80ms" : "0ms" }}
        >
          <span className="font-display text-xl font-light tracking-[0.2em] text-cream">
            STICHE ROYALE
          </span>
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
        <nav className="my-auto flex flex-col gap-3 px-8">
          {NAV_ITEMS.map((link, i) => {
            const active = location.pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                style={{ transitionDelay: open ? `${i * 60 + 120}ms` : "0ms" }}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "group flex items-center justify-between border-b py-5 transition-all duration-500",
                  open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0",
                  active ? "border-gold-light/40" : "border-cream/10"
                )}
              >
                <span
                  className={clsx(
                    "font-display text-3xl font-light tracking-[0.14em] transition-all duration-300",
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
            "flex shrink-0 gap-8 border-t border-cream/10 px-6 py-6 transition-all duration-500 ease-out justify-between",
            open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          )}
          style={{ transitionDelay: open ? "420ms" : "0ms" }}
        >
          <button className="flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-cream/70 transition-colors hover:text-gold-light">
            <User size={15} strokeWidth={1.25} />
            Account
          </button>

          <button className="flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-cream/70 transition-colors hover:text-gold-light">
            <Phone size={15} strokeWidth={1.25} />
            Contact
          </button>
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
      className={clsx(
        "fixed inset-x-0 top-0 z-50 bg-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        searchOpen ? "translate-y-0" : "pointer-events-none -translate-y-full"
      )}
    >
      <div className="mx-auto max-w-350 px-6 py-6 lg:px-12">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-widest2 text-ink/50">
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

        <div className="mt-6 flex items-center gap-3 border-b border-ink/20 pb-3">
          <Search size={18} strokeWidth={1.25} className="text-ink/40" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search products, collections..."
            className="w-full bg-transparent font-display text-xl placeholder:text-ink/30 focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest2 text-ink/40">
            Popular
          </span>
          {POPULAR_SEARCHES.map((item) => (
            <button
              key={item}
              className="border border-ink/15 px-3 py-1 text-[12px] text-ink/70 transition-colors hover:border-ink hover:text-ink"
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