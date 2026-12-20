import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, MessageCircle, Truck, RotateCcw, Ruler } from "lucide-react";
import clsx from "clsx";
import { getProduct, products } from "../data/products";
import type { Product } from "../data/products";
import { formatNaira } from "../lib/format";
import { site, whatsappLink } from "../data/site";
import { useShop } from "../context/shop-context";
import { usePageTitle } from "../hooks/usePageTitle";
import QuantityStepper from "../components/QuantityStepper";
import WishlistButton from "../components/WishlistButton";
import Accordion from "../components/Accordion";
import ProductGrid from "../components/ProductGrid";
import Reveal from "../components/Reveal";
import NotFound from "./NotFound";

function Detail({ product }: { product: Product }) {
  usePageTitle(product.name);
  const { addToCart } = useShop();

  const images = [product.image, ...(product.gallery ?? [])];
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [color, setColor] = useState<string | undefined>(product.colors?.[0]?.name);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  const onSale = !!product.compareAtPrice && product.compareAtPrice > product.price;
  const soldOut = product.inStock === false;

  const related = products
    .filter((p) => p.id !== product.id && p.section === product.section)
    .concat(products.filter((p) => p.id !== product.id && p.section !== product.section))
    .slice(0, 4);

  function handleAdd() {
    if (!size) {
      setSizeError(true);
      return;
    }
    addToCart({ productId: product.id, size, color, qty });
    setAdded(true);
  }

  const whatsappMessage = `Hello Stiche Royale, I'd like to order the ${product.name}${size ? ` (size ${size})` : ""}.`;

  return (
    <div className="pt-32 lg:pt-36">
      <div className="mx-auto max-w-350 px-6 pb-20 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-[12px] text-ink/55">
          <Link to="/" className="hover:text-royal">Home</Link> /{" "}
          <Link to={`/shop/${product.section}`} className="capitalize hover:text-royal">{product.section}</Link> /{" "}
          <span className="text-ink/80">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Gallery */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            {images.length > 1 && (
              <div className="flex gap-3 sm:flex-col">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show image ${i + 1}`}
                    aria-current={i === activeImage}
                    onClick={() => setActiveImage(i)}
                    className={clsx(
                      "h-20 w-16 overflow-hidden border bg-stone transition-colors",
                      i === activeImage ? "border-royal" : "border-transparent hover:border-ink/30",
                    )}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="relative flex-1 overflow-hidden bg-stone">
              <img
                src={images[activeImage]}
                alt={product.imageAlt}
                className="aspect-3/4 w-full object-cover"
              />
              {(product.tag || onSale) && (
                <span className="absolute left-4 top-4 bg-royal/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream">
                  {onSale ? "Sale" : product.tag}
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[12px] uppercase tracking-widest2 text-royal">{product.category}</p>
            <h1 className="mt-3 text-3xl font-medium leading-tight text-ink sm:text-4xl">{product.name}</h1>

            <div className="mt-4 flex items-baseline gap-3">
              <p className="font-display text-2xl text-ink">{formatNaira(product.price)}</p>
              {onSale && (
                <p className="text-base text-ink/40 line-through">{formatNaira(product.compareAtPrice!)}</p>
              )}
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-ink/70">{product.description}</p>

            {product.colors && product.colors.length > 0 && (
              <div className="mt-8">
                <p className="field-label">
                  Colour: <span className="text-ink">{color}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={c.name}
                      aria-pressed={color === c.name}
                      onClick={() => setColor(c.name)}
                      style={{ backgroundColor: c.hex }}
                      className={clsx(
                        "h-9 w-9 rounded-full border-2 border-cream outline-offset-2 transition-all",
                        color === c.name ? "outline-2 outline-royal" : "outline-1 outline-ink/20 hover:outline-ink/50",
                      )}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <p className="field-label mb-0">Size</p>
                <Link to="/size-guide" className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 underline underline-offset-4 hover:text-royal">
                  <Ruler size={13} /> Size guide
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a size">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                      setAdded(false);
                    }}
                    className={clsx(
                      "min-w-12 border px-4 py-2.5 text-[13px] transition-colors",
                      size === s
                        ? "border-royal bg-royal text-cream"
                        : "border-ink/20 text-ink hover:border-royal hover:text-royal",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p role="alert" className="mt-3 text-[13px] text-red-700">
                  Please choose a size first.
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantityStepper
                value={qty}
                onChange={(n) => {
                  setQty(n);
                  setAdded(false);
                }}
              />
              <button
                type="button"
                onClick={handleAdd}
                disabled={soldOut}
                className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {soldOut ? "Sold out" : added ? (<><Check size={16} /> Added to bag</>) : "Add to bag"}
              </button>
              <WishlistButton productId={product.id} className="border border-ink/20 bg-transparent" />
            </div>

            {added && (
              <p role="status" className="mt-4 text-[14px] text-ink/70">
                Added.{" "}
                <Link to="/cart" className="text-royal underline underline-offset-4">View your bag</Link> or keep browsing.
              </p>
            )}

            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost-purple mt-4 w-full"
            >
              <MessageCircle size={16} /> Order on WhatsApp
            </a>

            <ul className="mt-8 grid gap-3 text-[13px] text-ink/65">
              <li className="flex items-center gap-3">
                <Truck size={16} className="text-royal" />
                Free delivery over {formatNaira(site.freeShippingThreshold)}
              </li>
              <li className="flex items-center gap-3">
                <RotateCcw size={16} className="text-royal" />
                {site.returnWindowDays}-day returns on unworn items
              </li>
            </ul>

            <div className="mt-8">
              <Accordion
                defaultOpenFirst
                items={[
                  {
                    id: "details",
                    title: "Details",
                    content: (
                      <ul className="list-disc space-y-2 pl-5">
                        {product.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    id: "shipping",
                    title: "Shipping & returns",
                    content: (
                      <p>
                        We deliver across Nigeria. See our{" "}
                        <Link to="/shipping-returns" className="text-royal underline underline-offset-4">
                          shipping and returns policy
                        </Link>{" "}
                        for fees, timelines and how to return an item.
                      </p>
                    ),
                  },
                  {
                    id: "care",
                    title: "Care",
                    content: (
                      <p>
                        Follow the care label inside the garment. For more guidance, read our{" "}
                        <Link to="/care-instructions" className="text-royal underline underline-offset-4">
                          care instructions
                        </Link>
                        .
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-28">
            <Reveal>
              <h2 className="mb-10 text-3xl text-ink sm:text-4xl">You may also like</h2>
            </Reveal>
            <ProductGrid products={related} />
          </section>
        )}
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id = "" } = useParams();
  const product = getProduct(id);
  if (!product) return <NotFound />;
  // key resets size/qty/gallery state when moving between products
  return <Detail key={product.id} product={product} />;
}
