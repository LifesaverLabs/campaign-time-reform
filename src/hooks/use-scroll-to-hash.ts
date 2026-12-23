import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls to the section named in the address, such as /standards#debates.
 * The browser tries this before React has drawn the page, so it misses on a fresh load.
 */
export function useScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    let cancelled = false;
    const scroll = () => {
      if (!cancelled) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    };

    scroll();
    // Fonts and images that arrive late move the section, so settle on it once they are in.
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    Promise.all([loaded, document.fonts?.ready]).then(scroll);

    // Never pull the page back once the visitor has started moving it.
    const cancel = () => {
      cancelled = true;
    };
    const events = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    events.forEach((name) => window.addEventListener(name, cancel, { once: true, passive: true }));
    return () => {
      cancel();
      events.forEach((name) => window.removeEventListener(name, cancel));
    };
  }, [pathname, hash]);
}
