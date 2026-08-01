import { Link } from "react-router-dom";
import { Search, User, ShoppingBag, } from "lucide-react";


export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
    
        <div className="flex items-center gap-8">
          <Link to="/shop/men"> Men </Link>
          <Link to="/shop/women"> Women </Link>
          <Link to="/shop/collections"> Collections </Link>
          <Link to="/about"> Our Story </Link>
          <Link to="/journal"> Journal </Link>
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