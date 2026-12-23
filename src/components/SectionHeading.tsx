import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <span className={clsx("eyebrow", align === "center" && "justify-center", dark && "text-gold-light")}>
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          "text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08]",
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
