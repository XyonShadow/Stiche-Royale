import { useEffect } from "react";

// Sets the browser tab title for the current page.
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Stiche Royale` : "Stiche Royale | Refined Fashion, Kano";
  }, [title]);
}
