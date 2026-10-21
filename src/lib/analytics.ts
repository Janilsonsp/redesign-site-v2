type ConsentStatus = "granted" | "denied";

const CONSENT_KEY = "c3-cookie-consent";
const CONSENT_EVENT = "c3:consent-changed";
const OPEN_PREFERENCES_EVENT = "c3:open-consent-preferences";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const envMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

export const GA_MEASUREMENT_ID = (envMeasurementId || "G-DQZGDR3459").trim();

const isConfigured = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID);

let initialized = false;

export function getConsent(): ConsentStatus | null {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(status: ConsentStatus) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CONSENT_KEY, status);
  } catch {
    return;
  }

  if (status === "denied") {
    withdrawAnalyticsConsent();
  }

  window.dispatchEvent(new CustomEvent<ConsentStatus>(CONSENT_EVENT, { detail: status }));
}

export function onConsentChange(handler: (status: ConsentStatus) => void) {
  if (typeof window === "undefined") return () => {};

  const listener = (event: Event) => {
    handler((event as CustomEvent<ConsentStatus>).detail);
  };

  window.addEventListener(CONSENT_EVENT, listener);
  return () => window.removeEventListener(CONSENT_EVENT, listener);
}

export function openConsentPreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
}

export function onOpenConsentPreferences(handler: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener(OPEN_PREFERENCES_EVENT, handler);
  return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, handler);
}

export function initAnalytics(): boolean {
  if (typeof window === "undefined" || !isConfigured || getConsent() !== "granted") {
    return false;
  }

  if (initialized) return true;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  window.gtag("js", new Date());
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  if (!document.getElementById("ga4-script")) {
    const script = document.createElement("script");
    script.id = "ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }

  window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  initialized = true;

  return true;
}

export function trackPageView(path?: string) {
  if (typeof window === "undefined" || !initialized) return;

  window.gtag?.("event", "page_view", {
    page_path: path ?? window.location.pathname + window.location.search,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !initialized) return;
  window.gtag?.("event", name, params);
}

export function trackOutboundLink(href: string, text = "") {
  let method: "whatsapp" | "email" | "phone" | null = null;

  if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) {
    method = "whatsapp";
  } else if (href.startsWith("mailto:")) {
    method = "email";
  } else if (href.startsWith("tel:")) {
    method = "phone";
  }

  if (!method) return;

  trackEvent("generate_lead", {
    method,
    link_url: href,
    link_text: text,
  });
}

function withdrawAnalyticsConsent() {
  if (typeof window === "undefined") return;

  window.gtag?.("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  const host = window.location.hostname.replace(/^www\./, "");

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (!name) return;
    if (name !== "_ga" && name !== "_gid" && name !== "_gat" && !name.startsWith("_ga_")) return;

    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
  });

  initialized = false;
}
