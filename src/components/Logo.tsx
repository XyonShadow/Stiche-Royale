import clsx from "clsx";

// Logo files live in /public/logo. To swap them, replace the PNGs there (keep the same names).
//   mark-light.png      purple monogram, for light backgrounds
//   mark-dark.png       gold and lavender monogram, for dark backgrounds
//   wordmark-purple.png / wordmark-light.png   the "Stitché Royalé" lettering in each colour
//   full-light.png / full-dark.png             the full logo with ornaments

type LogoProps = {
  /** "light" = for dark or photo backgrounds, "dark" = for light backgrounds */
  tone?: "light" | "dark";
  className?: string;
  showMark?: boolean;
  showWordmark?: boolean;
};

export default function Logo({ tone = "dark", className, showMark = true, showWordmark = true }: LogoProps) {
  const onLight = tone === "dark";

  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      {showMark && (
        <img
          src={onLight ? "/logo/mark-light.png" : "/logo/mark-dark.png"}
          alt=""
          width={360}
          height={360}
          className="h-10 w-auto sm:h-11"
        />
      )}
      {showWordmark && (
        <img
          src={onLight ? "/logo/wordmark-purple.png" : "/logo/wordmark-light.png"}
          alt="Stitché Royalé"
          className="h-4.5 w-auto max-[430px]:hidden sm:h-5.5"
        />
      )}
    </span>
  );
}
