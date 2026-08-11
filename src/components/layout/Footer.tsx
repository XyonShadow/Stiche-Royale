import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaXTwitter, FaPinterest, FaTiktok } from "react-icons/fa6";

const SOCIALS = [
  { Icon: FaPinterest, label: "Pinterest", href: "https://pinterest.com" },
  { Icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: FaXTwitter, label: "X", href: "https://x.com" },
  { Icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { Icon: FaTiktok, label: "TikTok", href: "https://tiktok.com" },
];

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Men", to: "/shop/men" },
      { label: "Women", to: "/shop/women" },
      { label: "Bridal & Occasion", to: "/shop/bridal-occasion" },
      { label: "Accessories", to: "/shop/accessories" },
      { label: "New Arrivals", to: "/shop/new" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Craftsmanship", to: "/craftsmanship" },
      { label: "Journal", to: "/journal" },
      { label: "Careers", to: "/careers" },
      { label: "Press", to: "/press" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Size Guide", to: "/size-guide" },
      { label: "Shipping & Returns", to: "/shipping-returns" },
      { label: "Care Instructions", to: "/care-instructions" },
      { label: "Contact Us", to: "/contact" },
      { label: "FAQs", to: "/faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-onyx pt-20 text-cream/70">
      <div className="mx-auto max-w-350 px-6 lg:px-12">
        <div className="grid gap-12 pb-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="font-display text-2xl tracking-[0.12em] text-cream">Stiche Royale</span>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed">
              Refined fashion designed for those who value timeless elegance, exceptional detail, and effortless style.
            </p>
            <div className="mt-6 flex gap-4">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="flex h-9 w-9 items-center justify-center border border-cream/20 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] uppercase tracking-widest2 text-cream/50">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[14px] transition-colors hover:text-gold-light"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-8 text-[12px] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Stiche Royale. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-cream/70">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cream/70">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}