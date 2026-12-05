import { useEffect, useRef } from "react";
import { trackEvent } from "../data/analyticsService";

const BOTTOM_THRESHOLD_PX = 24;

/** Fires a "scroll_bottom" analytics event once per page load, the first
 * time the visitor scrolls within BOTTOM_THRESHOLD_PX of the document end. */
export function useScrollBottomTracking(): void {
  const firedRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (firedRef.current) return;
      const scrolledToEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD_PX;
      if (scrolledToEnd) {
        firedRef.current = true;
        trackEvent("scroll_bottom");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
