type AnalyticsProperties = Record<string, string>;

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, string>>;
};

const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export function getUtm(): string {
  const params = new URLSearchParams(window.location.search);
  return JSON.stringify(Object.fromEntries(
    utmKeys
      .map((key) => [key, params.get(key)] as const)
      .filter((entry): entry is readonly [string, string] => entry[1] !== null),
  ));
}

export function track(event: string, properties: AnalyticsProperties): void {
  const eventData = { event, ...properties };
  (window as AnalyticsWindow).dataLayer?.push(eventData);
  document.dispatchEvent(new CustomEvent(event, { detail: properties }));
}
