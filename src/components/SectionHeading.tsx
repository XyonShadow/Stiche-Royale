import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow: string;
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
      <span className={clsx("eyebrow", align === "center" && "justify-center", dark && "text-gold-light")}>{eyebrow}</span>
      <h2 
        className={clsx("mt-5 text-4xl sm:text-5xl font-display font-medium leading-[1.08]", dark ? "text-cream" : "text-ink")}
      >
        {title}
      </h2>
      {description && (
        <p className={clsx("mt-5 text-[15px] leading-relaxed", dark ? "text-cream/70" : "text-ink/65")}>{description}</p>
      )}
    </div>
  );
}