import { track as vercelTrack } from "@vercel/analytics";

export type AnalyticsEvent =
  | "cta_click"
  | "wallet_connect_start"
  | "wallet_connect_success"
  | "wallet_unavailable"
  | "waitlist_submit"
  | "language_switch";

export type AnalyticsProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// Meta standard events used by ad optimization.
const META_STANDARD: Partial<Record<AnalyticsEvent, string>> = {
  wallet_connect_success: "CompleteRegistration",
  waitlist_submit: "Lead",
};

/** Fire-and-forget. Never throws, never blocks the UI. */
export function track(name: AnalyticsEvent, props: AnalyticsProps = {}): void {
  if (typeof window === "undefined") return;
  try {
    vercelTrack(name, props);
  } catch {
    /* provider missing or blocked */
  }
  try {
    const standard = META_STANDARD[name];
    if (standard) window.fbq?.("track", standard, props);
    else window.fbq?.("trackCustom", name, props);
  } catch {
    /* pixel missing or blocked */
  }
}

/** Keep utm_* from the landing URL for later events and outgoing app links (LP-04). */
export function getUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const [k, v] of params) if (k.startsWith("utm_")) out[k] = v;
  try {
    if (Object.keys(out).length) sessionStorage.setItem("st_utm", JSON.stringify(out));
    else return JSON.parse(sessionStorage.getItem("st_utm") ?? "{}");
  } catch {
    /* storage blocked */
  }
  return out;
}
