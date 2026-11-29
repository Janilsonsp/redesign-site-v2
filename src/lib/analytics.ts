type ConsentStatus = "granted" | "denied";

const CONSENT_KEY = "c3-cookie-consent";
const CONSENT_EVENT = "c3:consent-changed";
const OPEN_PREFERENCES_EVENT = "c3:open-consent-preferences";
const ATTRIBUTION_KEY = "c3-attribution";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID =
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || "G-DQZGDR3459";

const analyticsEnabled = import.meta.env.VITE_ANALYTICS_ENABLED !== "false";
const isConfigured = analyticsEnabled && /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID);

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
  if (
    typeof window === "undefined" ||
    !isConfigured ||
    getConsent() !== "granted" ||
    typeof window.gtag !== "function"
  ) {
    return false;
  }

  if (initialized) return true;

  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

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

export function trackLead(
  leadType: "whatsapp" | "phone" | "email" | "quote_form",
  details?: Record<string, unknown>,
) {
  trackEvent("generate_lead", {
    lead_type: leadType,
    ...details,
  });
  trackEvent(`${leadType}_click`, details);
}

export function trackProductView(product: {
  id: string;
  name: string;
  slug: string;
  category: string;
  featured?: boolean;
}) {
  trackEvent("view_item", {
    currency: "BRL",
    item_id: product.id,
    item_name: product.name,
    item_category: product.category,
    item_list_name: "Produto",
    featured: Boolean(product.featured),
  });
}

export function trackProductSelect(product: {
  id: string;
  name: string;
  slug: string;
  category: string;
}) {
  trackEvent("select_item", {
    item_id: product.id,
    item_name: product.name,
    item_category: product.category,
    item_list_name: "Catálogo",
  });
}

export function trackCategoryFilter(category: string) {
  trackEvent("category_filter", { category });
}

export function trackFaqOpen(question: string) {
  trackEvent("faq_open", { question });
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

  trackLead(method, {
    link_url: href,
    link_text: text.slice(0, 100),
  });
}

export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  referrer?: string;
}

const ATTRIBUTION_FIELDS: (keyof Attribution)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
];

export function captureAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const stored = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const previous: Attribution = stored ? JSON.parse(stored) : {};
    const next: Attribution = { ...previous };

    for (const field of ATTRIBUTION_FIELDS) {
      const value = params.get(field);
      if (value) next[field] = value;
    }

    if (!next.referrer && document.referrer) {
      next.referrer = document.referrer;
    }

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}

export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    return stored ? (JSON.parse(stored) as Attribution) : captureAttribution();
  } catch {
    return null;
  }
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
