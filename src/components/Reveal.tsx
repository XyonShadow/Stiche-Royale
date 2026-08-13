import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";
import clsx from "clsx";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "span";
}

// uses useReveal to trigger scroll-based reveal animations
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const { ref, visible } = useReveal();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={clsx("reveal", visible && "is-visible", className)}
      style={{ animationDelay: visible ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}