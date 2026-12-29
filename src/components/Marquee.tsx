const PHRASES = [
  "Hand-finished in Kano",
  "Timeless tailoring",
  "Native heritage, modern cut",
  "Bespoke by appointment",
  "Free delivery over ₦250,000",
];

// Scrolling brand ribbon. Two identical halves make the -50% loop seamless.
export default function Marquee({ dark = false }: { dark?: boolean }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {PHRASES.map((phrase) => (
        <span key={phrase} className="flex items-center gap-6 pr-6">
          <span
            className={`font-display text-[13px] italic tracking-wide sm:text-sm ${
              dark ? "text-cream/85" : "text-ink/75"
            }`}
          >
            {phrase}
          </span>
          <span className={`text-[7px] ${dark ? "text-gold-light" : "text-gold"}`}>◆</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee border-y py-3 ${
        dark ? "border-cream/15 bg-onyx" : "border-ink/10 bg-parchment/60"
      }`}
      aria-label="Stiche Royale promises"
    >
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
