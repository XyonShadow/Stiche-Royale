import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaXTwitter, FaPinterest, FaTiktok } from "react-icons/fa6";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SOCIALS as SOCIAL_URLS, site } from "../../data/site";

const SOCIALS = [
  { Icon: FaInstagram, label: "Instagram", href: SOCIAL_URLS.instagram },
  { Icon: FaTiktok, label: "TikTok", href: SOCIAL_URLS.tiktok },
  { Icon: FaFacebookF, label: "Facebook", href: SOCIAL_URLS.facebook },
  { Icon: FaXTwitter, label: "X", href: SOCIAL_URLS.x },
  { Icon: FaPinterest, label: "Pinterest", href: SOCIAL_URLS.pinterest },
];

const columns = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", to: "/shop/new" },
      { label: "Men", to: "/shop/men" },
      { label: "Women", to: "/shop/women" },
      { label: "Native", to: "/shop/native" },
      { label: "Bridal & Occasion", to: "/shop/occasion" },
      { label: "Accessories", to: "/shop/accessories" },
      { label: "Sale", to: "/shop/sale" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Collections", to: "/collections" },
      { label: "Bespoke", to: "/bespoke" },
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
      { label: "FAQs", to: "/faq" },
      { label: "Contact Us", to: "/contact" },
      { label: "My Account", to: "/account" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-onyx pt-20 text-cream/70">
      <div className="mx-auto max-w-350 px-6 lg:px-12">
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="Stiche Royale home" className="inline-block">
              <img src="/logo/full-dark.png" alt="Stitché Royalé" className="w-36" />
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed">
              Refined fashion designed for those who value timeless elegance, exceptional detail, and effortless style.
            </p>

            <ul className="mt-6 space-y-3 text-[13px]">
              <li className="flex items-center gap-3">
                <MapPin size={15} className="shrink-0 text-gold-light" /> {site.location}
              </li>
              <li className="flex items-center gap-3">
                <Clock size={15} className="shrink-0 text-gold-light" /> {site.hours}
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-gold-light">
                  <Mail size={15} className="shrink-0 text-gold-light" /> {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-gold-light">
                  <Phone size={15} className="shrink-0 text-gold-light" /> {site.phone}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="flex h-9 w-9 items-center justify-center border border-cream/20 transition-colors hover:border-gold hover:text-gold-light"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-body text-[13px] font-medium text-cream/70">{col.title}</h3>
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

        <div className="overflow-hidden pb-4 pt-14" aria-hidden="true">
          <p className="whitespace-nowrap text-center font-display text-[clamp(3.5rem,13vw,11rem)] font-light italic leading-[0.9] text-cream/[0.08]">
            Stiche Royale
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-8 text-[12px] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Stiche Royale. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-cream/70">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cream/70">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
