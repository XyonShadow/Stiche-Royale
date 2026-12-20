import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";

// Approximate body measurements in centimetres. Adjust to match your own patterns.
const CHARTS = {
  women: {
    headers: ["Size", "Bust", "Waist", "Hips"],
    rows: [
      ["XS", "82", "64", "88"],
      ["S", "86", "68", "92"],
      ["M", "90", "72", "96"],
      ["L", "96", "78", "102"],
      ["XL", "102", "84", "108"],
      ["XXL", "108", "90", "114"],
    ],
  },
  men: {
    headers: ["Size", "Chest", "Waist", "Hips"],
    rows: [
      ["XS", "86", "72", "90"],
      ["S", "91", "77", "95"],
      ["M", "97", "83", "100"],
      ["L", "102", "89", "105"],
      ["XL", "107", "94", "110"],
      ["XXL", "112", "99", "115"],
    ],
  },
} as const;

type ChartKey = keyof typeof CHARTS;

export default function SizeGuide() {
  usePageTitle("Size Guide");
  const [tab, setTab] = useState<ChartKey>("women");
  const chart = CHARTS[tab];

  return (
    <>
      <PageHero
        eyebrow="Client care"
        title="Size guide"
        description="Measurements are body measurements in centimetres. If you're between sizes, we recommend sizing up for tailoring and down for knitwear."
        crumbs={[{ label: "Size guide" }]}
      />

      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="inline-flex border border-ink/20" role="tablist" aria-label="Size chart">
          {(["women", "men"] as const).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={clsx(
                "px-8 py-3 text-[12px] uppercase tracking-widest2 transition-colors",
                tab === k ? "bg-royal text-cream" : "text-ink/70 hover:text-royal",
              )}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[14px]">
            <caption className="sr-only">{tab} size chart in centimetres</caption>
            <thead>
              <tr className="bg-royal text-cream">
                {chart.headers.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 text-[11px] font-medium uppercase tracking-widest2">
                    {h}
                    {h !== "Size" && <span className="ml-1 opacity-60">(cm)</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.rows.map((row) => (
                <tr key={row[0]} className="border-b border-ink/10 odd:bg-white/40">
                  {row.map((cell, i) => (
                    <td key={i} className={clsx("px-5 py-3.5", i === 0 && "font-display text-lg text-royal")}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl text-ink">How to measure</h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              ["Bust / Chest", "Around the fullest part, keeping the tape level under the arms."],
              ["Waist", "Around your natural waist, the narrowest part of your torso."],
              ["Hips", "Around the fullest part of your hips, about 20cm below the waist."],
            ].map(([t, d]) => (
              <div key={t} className="border border-ink/10 bg-white/40 p-5">
                <dt className="font-display text-lg text-ink">{t}</dt>
                <dd className="mt-2 text-[14px] leading-relaxed text-ink/65">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-12 text-[14px] text-ink/65">
          Want a guaranteed fit? We make pieces to your exact measurements.{" "}
          <Link to="/bespoke" className="text-royal underline underline-offset-4">Explore bespoke</Link>.
        </p>
      </div>
    </>
  );
}
