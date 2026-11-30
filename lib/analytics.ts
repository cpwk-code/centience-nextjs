/**
 * Conversion events for the buying journey.
 *
 * Sent through gtag, so Google Consent Mode applies: with analytics consent
 * declined, GA receives only cookieless pings. Never pass personal data or
 * form contents here. Use intent, placement and page only.
 *
 * Events:
 *  - review_cta_click         a "Book a 30-minute review" button was clicked
 *  - calendar_handoff_click   the visitor opened the Microsoft Bookings calendar
 *  - review_request_submitted the request form was accepted by /api/contact
 *
 * A calendar click is not a booked meeting; confirmed bookings live in
 * Microsoft Bookings / HubSpot.
 */
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: Params = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, { page_path: window.location.pathname, ...params });
  } catch {
    // Analytics must never break the page.
  }
}
