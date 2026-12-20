import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { infoPages } from "../data/infoPages";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import NotFound from "./NotFound";

function Page({ pageKey }: { pageKey: string }) {
  const page = infoPages[pageKey];
  usePageTitle(page.title);

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.intro} crumbs={[{ label: page.title }]} />

      <div className="mx-auto max-w-3xl px-6 py-16">
        {page.notice && (
          <p className="mb-10 flex gap-3 border border-gold/40 bg-gold/10 p-4 text-[13px] leading-relaxed text-ink/75">
            <Info size={18} className="mt-0.5 shrink-0 text-gold" />
            {page.notice}
          </p>
        )}

        <div className="prose-sr">
          {page.sections.map((s, i) => (
            <section key={s.heading} className={i === 0 ? "[&>h2]:mt-0" : undefined}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <p className="mt-16 border-t border-ink/10 pt-8 text-[14px] text-ink/60">
          Need help with something else?{" "}
          <Link to="/contact" className="text-royal underline underline-offset-4">Contact us</Link> or read our{" "}
          <Link to="/faq" className="text-royal underline underline-offset-4">FAQs</Link>.
        </p>
      </div>
    </>
  );
}

export default function InfoPage({ page }: { page: string }) {
  if (!infoPages[page]) return <NotFound />;
  return <Page pageKey={page} />;
}
