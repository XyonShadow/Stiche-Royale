import { Link } from "react-router-dom";
import { Search, User, ShoppingBag, } from "lucide-react";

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
  return (
    <header className="border-b border-gray-200 bg-white">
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

        <Link to="/" className="font-display text-2xl tracking-wide">
          Stiche Royale
        </Link>

        <div className="flex items-center gap-4">
          <button aria-label="Search">
            <Search size={19} strokeWidth={1.5} />
          </button>
          <button aria-label="Account">
            <User size={19} strokeWidth={1.5} />
          </button>
          <button aria-label={"Shopping bag"}>
            <ShoppingBag size={19} strokeWidth={1.5} />
          </button>
        </div>
      </nav>
    </header>
  );
}