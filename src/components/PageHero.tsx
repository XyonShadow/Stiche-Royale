import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; to?: string };

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

// Quiet header for inner pages: small breadcrumbs, a modest title, no coloured band.
export default function PageHero({ eyebrow, title, description, crumbs, children }: PageHeroProps) {
  return (
    <section className="pb-8 pt-32 lg:pt-36">
      <div className="mx-auto max-w-400 px-5 md:px-8 xl:px-16">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-[13px] text-ink/55">
            <Link to="/" className="transition-colors hover:text-royal">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight size={12} />
                {c.to ? (
                  <Link to={c.to} className="transition-colors hover:text-royal">{c.label}</Link>
                ) : (
                  <span className="text-ink/80">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow mb-2">{eyebrow}</span>}
        <h1 className="max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] text-ink">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/65">{description}</p>}
        {children}
      </div>
    </section>
  );
}
