import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Jump back to the top whenever the route changes (but not for #hash links).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
