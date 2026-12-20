import clsx from "clsx";

// To use your own logo file: put it in /public (e.g. /public/logo.svg) and set
// this to "/logo.svg". Leave as null to use the built-in purple monogram + wordmark.
const LOGO_SRC: string | null = null;

type LogoProps = {
  /** "light" = cream wordmark for dark/photo backgrounds, "dark" = purple wordmark for light backgrounds */
  tone?: "light" | "dark";
  className?: string;
  showMark?: boolean;
};

export default function Logo({ tone = "dark", className, showMark = true }: LogoProps) {
  if (LOGO_SRC) {
    return <img src={LOGO_SRC} alt="Stiche Royale" className={clsx("h-9 w-auto", className)} />;
  }

  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      {showMark && (
        <span
          aria-hidden="true"
          className={clsx(
            "flex h-9 w-9 items-center justify-center font-display text-[15px] font-semibold tracking-wider transition-colors duration-300",
            tone === "dark" ? "bg-royal text-cream" : "border border-cream/60 text-cream",
          )}
        >
          SR
        </span>
      )}
      <span
        className={clsx(
          "font-display text-[22px] font-light tracking-[0.2em] transition-colors duration-300 sm:text-[26px]",
          tone === "dark" ? "text-royal" : "text-cream",
        )}
      >
        STICHE ROYALE
      </span>
    </span>
  );
}
