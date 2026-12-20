import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

type Crumb = { label: string; to?: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

// Standard header band for inner pages. Sits below the fixed navbar.
export default function PageHero({ eyebrow, title, description, crumbs, children }: PageHeroProps) {
  return (
    <section className="border-b border-ink/10 bg-lilac/60 pt-36 pb-14 lg:pb-16">
      <div className="mx-auto max-w-350 px-6 lg:px-12">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-[12px] text-ink/55">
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
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/65 sm:text-base">{description}</p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
