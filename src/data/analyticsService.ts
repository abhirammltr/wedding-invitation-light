export type AnalyticsKind = "pageview" | "scroll_bottom";

/** Fire-and-forget. Safe to call even if the API route 404s (e.g. in `vite dev`
 * without `vercel dev`). */
export function trackEvent(kind: AnalyticsKind): void {
  void fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind }),
  }).catch(() => {});
}
