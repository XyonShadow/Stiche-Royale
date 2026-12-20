import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type EmptyStateProps = {
  title: string;
  message: string;
  icon?: ReactNode;
  actionLabel?: string;
  actionTo?: string;
};

export default function EmptyState({ title, message, icon, actionLabel, actionTo }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center border border-dashed border-ink/20 bg-white/30 px-6 py-20 text-center">
      {icon && <div className="mb-5 text-royal/70">{icon}</div>}
      <h2 className="font-display text-2xl text-ink sm:text-3xl">{title}</h2>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/60">{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary mt-8">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
