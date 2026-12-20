import { useState, type FormEvent } from "react";
import { MessageCircle, Ruler, Scissors, Shirt, Sparkles } from "lucide-react";
import { site, whatsappLink } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

const STEPS = [
  { Icon: MessageCircle, title: "Consultation", text: "Tell us what you have in mind: the occasion, the mood, the references you love." },
  { Icon: Ruler, title: "Measurements", text: "We take careful measurements in person in Kano, or guide you through taking them yourself." },
  { Icon: Shirt, title: "Fabric & design", text: "Choose your fabric, cut and finishing details. We'll advise on what works best." },
  { Icon: Scissors, title: "Fitting & finish", text: "Your piece is made, fitted and adjusted until it sits exactly right." },
];

export default function Bespoke() {
  usePageTitle("Bespoke");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const message = [
      "Hello Stiche Royale, I'd like to enquire about a bespoke piece.",
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Garment: ${get("garment")}`,
      `Needed by: ${get("date") || "Flexible"}`,
      "",
      get("details"),
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Custom / Bespoke"
        title="Made for you, and only you."
        description="From a single agbada to a full wedding party, we design and tailor pieces around your measurements, your fabric and your occasion."
        crumbs={[{ label: "Bespoke" }]}
      />

      <section className="mx-auto max-w-350 px-6 py-20 lg:px-12">
        <Reveal>
          <h2 className="text-3xl text-ink sm:text-4xl">How it works</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="h-full border border-ink/10 bg-white/40 p-7">
                <Icon size={26} strokeWidth={1.25} className="text-royal" />
                <p className="mt-6 text-[11px] uppercase tracking-widest2 text-ink/40">Step {i + 1}</p>
                <h3 className="mt-2 text-xl text-ink">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-onyx py-24 text-cream">
        <div className="mx-auto grid max-w-350 gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:px-12">
          <Reveal>
            <span className="eyebrow text-gold-light">Start a request</span>
            <h2 className="mt-5 text-4xl leading-tight text-cream sm:text-5xl">Tell us what you&rsquo;re dreaming of.</h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cream/70">
              Share a few details and we&rsquo;ll continue the conversation on WhatsApp. Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="text-gold-light underline underline-offset-4">{site.email}</a>.
            </p>
            <p className="mt-8 flex items-center gap-3 text-[13px] text-cream/60">
              <Sparkles size={16} className="text-gold-light" /> Timelines depend on the design. We&rsquo;ll confirm yours when we talk.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="space-y-5 border border-cream/10 bg-royal-deep/40 p-7 sm:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="b-name" className="field-label text-cream/60">Your name</label>
                  <input id="b-name" name="name" required autoComplete="name" className="field border-cream/20 bg-transparent text-cream" />
                </div>
                <div>
                  <label htmlFor="b-phone" className="field-label text-cream/60">Phone / WhatsApp</label>
                  <input id="b-phone" name="phone" type="tel" required autoComplete="tel" className="field border-cream/20 bg-transparent text-cream" />
                </div>
                <div>
                  <label htmlFor="b-garment" className="field-label text-cream/60">What should we make?</label>
                  <input id="b-garment" name="garment" required placeholder="e.g. Agbada, two-piece suit, gown" className="field border-cream/20 bg-transparent text-cream" />
                </div>
                <div>
                  <label htmlFor="b-date" className="field-label text-cream/60">Needed by (optional)</label>
                  <input id="b-date" name="date" type="date" className="field border-cream/20 bg-transparent text-cream scheme-dark" />
                </div>
              </div>
              <div>
                <label htmlFor="b-details" className="field-label text-cream/60">Details & inspiration</label>
                <textarea id="b-details" name="details" rows={5} required placeholder="Fabric ideas, colours, the occasion, links to inspiration..." className="field border-cream/20 bg-transparent text-cream" />
              </div>
              <button type="submit" className="btn-gold w-full">
                <MessageCircle size={16} /> Continue on WhatsApp
              </button>
              {sent && (
                <p role="status" className="text-[13px] text-gold-light">
                  WhatsApp should have opened with your request. If it didn&rsquo;t, message us directly on {site.phone}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
