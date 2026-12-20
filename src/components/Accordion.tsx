import type { ReactNode } from "react";
import { Plus } from "lucide-react";

type AccordionItem = { id: string; title: string; content: ReactNode };

// Native <details> keeps this accessible and keyboard friendly with no extra state.
export default function Accordion({ items, defaultOpenFirst = false }: { items: AccordionItem[]; defaultOpenFirst?: boolean }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((item, i) => (
        <details key={item.id} className="group" open={defaultOpenFirst && i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg text-ink transition-colors hover:text-royal [&::-webkit-details-marker]:hidden">
            {item.title}
            <Plus size={18} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="pb-6 pr-10 text-[15px] leading-relaxed text-ink/70">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
