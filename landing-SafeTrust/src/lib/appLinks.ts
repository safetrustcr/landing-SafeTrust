// Build links from the landing page into the frontend-SafeTrust app.
// Everything here switches off when PUBLIC_APP_URL is not set.
const APP_URL = (import.meta.env.PUBLIC_APP_URL as string | undefined)?.trim();

export const hasApp = Boolean(APP_URL);

export type AppTarget = "guest" | "host" | "wallet";

// Where each audience lands after signing up in frontend-SafeTrust.
const REDIRECTS: Record<AppTarget, string> = {
  guest: "/rent",
  host: "/dashboard",
  wallet: "/rent",
};

// Shared with LP-03 analytics.getUtm(); kept local so this change builds on main.
const UTM_STORAGE_KEY = "st_utm";

/** Build-time URL (no UTMs from the visitor yet). Returns null when PUBLIC_APP_URL is unset. */
export function appHref(target: AppTarget, content: string): string | null {
  if (!APP_URL) return null;
  const url = new URL("/register", APP_URL);
  url.searchParams.set("redirect", REDIRECTS[target]);
  url.searchParams.set("utm_source", "landing");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

/** Browser only: the visitor's own utm_* (from an ad) wins over the landing defaults. */
function visitorUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of params) if (key.startsWith("utm_")) out[key] = value;
  try {
    if (Object.keys(out).length) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(out));
    } else {
      return JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) ?? "{}") as Record<string, string>;
    }
  } catch {
    /* storage blocked */
  }
  return out;
}

/** Browser-side: rewrite every a[data-app-link] to carry the visitor's utm_*. */
export function decorateAppLinks(root: ParentNode = document): void {
  const utm = visitorUtm();
  if (!Object.keys(utm).length) return;
  root.querySelectorAll<HTMLAnchorElement>("a[data-app-link]").forEach((a) => {
    try {
      const url = new URL(a.href);
      for (const [key, value] of Object.entries(utm)) url.searchParams.set(key, value);
      a.href = url.toString();
    } catch {
      /* invalid URL: leave the link as it is */
    }
  });
}
