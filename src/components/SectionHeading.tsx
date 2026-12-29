import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  /** Chapter-style numeral, e.g. "01", shown above the title */
  index?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  /** "sm" is a quiet one-line title, used above product grids */
  size?: "md" | "sm";
}

export default function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  dark = false,
  size = "md",
}: SectionHeadingProps) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {index && (
        <p className={clsx("chapter-mark", align === "center" && "justify-center", dark && "text-gold-light")}>
          <span>{index}</span>
          <span className="sr-only">Chapter</span>
        </p>
      )}
      {eyebrow && (
        <span className={clsx("eyebrow", align === "center" && "justify-center", dark && "text-gold-light")}>
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          "font-medium leading-[1.1]",
          size === "sm" ? "text-[clamp(1.5rem,2.4vw,2rem)]" : "text-[clamp(2rem,4vw,3.25rem)]",
          eyebrow && "mt-3",
          dark ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={clsx("mt-4 max-w-xl text-[16px] leading-relaxed", dark ? "text-cream/70" : "text-ink/65", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
