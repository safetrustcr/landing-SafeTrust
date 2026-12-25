import { track as vercelTrack } from "@vercel/analytics";

export type AnalyticsEvent =
  | "cta_click"
  | "wallet_connect_start"
  | "wallet_connect_success"
  | "wallet_unavailable"
  | "waitlist_submit"
  | "language_switch";

export type AnalyticsProps = Record<string, string | number | boolean>;

interface PendingAnalyticsEvent {
  name: AnalyticsEvent;
  props: AnalyticsProps;
}

const VALID_EVENTS: ReadonlySet<string> = new Set<AnalyticsEvent>([
  "cta_click",
  "wallet_connect_start",
  "wallet_connect_success",
  "wallet_unavailable",
  "waitlist_submit",
  "language_switch",
]);

const UTM_STORAGE_KEY = "st_utm";
const PENDING_EVENTS_KEY = "st_pending_events";
const MAX_PENDING_EVENTS = 20;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

// Meta standard events used by ad optimization.
const META_STANDARD: Partial<Record<AnalyticsEvent, string>> = {
  wallet_connect_success: "CompleteRegistration",
  waitlist_submit: "Lead",
};

function sanitizeProps(value: unknown): AnalyticsProps {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: AnalyticsProps = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
      out[k] = v;
    }
  }
  return out;
}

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
  try {
    window.dataLayer?.push({ event: name, ...props });
    document.dispatchEvent(new CustomEvent(name, { detail: props }));
  } catch {
    /* tag manager or DOM dispatch unavailable */
  }
}

/**
 * Persist an event across a same-origin navigation so it is not dropped if
 * the visitor navigates before the analytics script finishes loading.
 */
export function queueTrack(name: AnalyticsEvent, props: AnalyticsProps = {}): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = sessionStorage.getItem(PENDING_EVENTS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const queue: PendingAnalyticsEvent[] = Array.isArray(parsed)
      ? parsed.slice(-(MAX_PENDING_EVENTS - 1))
      : [];
    queue.push({ name, props });
    sessionStorage.setItem(PENDING_EVENTS_KEY, JSON.stringify(queue));
    return true;
  } catch {
    return false;
  }
}

/** Drain any events queued prior to navigation and send them via track(). */
export function flushPendingTracks(): void {
  if (typeof window === "undefined") return;
  let raw: string | null = null;
  try {
    raw = sessionStorage.getItem(PENDING_EVENTS_KEY);
    if (!raw) return;
    sessionStorage.removeItem(PENDING_EVENTS_KEY);
  } catch {
    return;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    for (const item of parsed) {
      if (
        item &&
        typeof item === "object" &&
        "name" in item &&
        typeof item.name === "string" &&
        VALID_EVENTS.has(item.name)
      ) {
        const props = "props" in item ? sanitizeProps(item.props) : {};
        track(item.name as AnalyticsEvent, props);
      }
    }
  } catch {
    /* ignore malformed stored queue */
  }
}

/** Keep utm_* from the landing URL for later events and outgoing app links (LP-04). */
export function getUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const [k, v] of params) if (k.startsWith("utm_")) out[k] = v;
  try {
    if (Object.keys(out).length) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(out));
    } else {
      const stored: unknown = JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) ?? "{}");
      if (stored && typeof stored === "object" && !Array.isArray(stored)) {
        const validated: Record<string, string> = {};
        for (const [k, v] of Object.entries(stored)) {
          if (k.startsWith("utm_") && typeof v === "string") validated[k] = v;
        }
        return validated;
      }
    }
  } catch {
    /* storage blocked */
  }
  return out;
}
