import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, User, ShoppingBag, } from "lucide-react";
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

export default function Navbar() {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);

  const solidNav = scrolled || location.pathname !== "/";

  // Update the navbar state based on scroll position.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solidNav ? "border-b border-ink/10 bg-cream/98 py-4 backdrop-blur" : "bg-transparent py-6"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <div className="flex items-center gap-8">
          {
            NAV_ITEMS.map(({ to, label }) => (
              <Link key={label} to={to}>
                {label}
              </Link>
            ))
          }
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

        <div className="flex items-center gap-4">
          <button aria-label="Search">
            <Search size={18} strokeWidth={1.5} className={solidNav ? "text-ink" : "text-cream"} />
          </button>
          <button aria-label="Account">
            <User size={18} strokeWidth={1.5} className={solidNav ? "text-ink" : "text-cream"}/>
          </button>
          <button aria-label={"Shopping bag"}>
            <ShoppingBag size={18} strokeWidth={1.5} className={solidNav ? "text-ink" : "text-cream"}/>
          </button>
        </div>
      </nav>
    </header>
  );
}