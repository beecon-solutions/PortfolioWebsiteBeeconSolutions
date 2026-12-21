/**
 * Privacy-first analytics scaffold for Beecon Solutions.
 *
 * Zero third-party scripts are loaded until you configure either:
 *   - VITE_PLAUSIBLE_DOMAIN (recommended: cookie-less, no consent banner required)
 *   - VITE_GA_MEASUREMENT_ID (GA4: add a cookie/consent notice if serving EU/UK visitors)
 *
 * Events tracked:
 *   - quink_cta_click
 *   - contact_form_submit
 *   - outbound_social_click
 */

export type AnalyticsEventName =
  | 'quink_cta_click'
  | 'contact_form_submit'
  | 'outbound_social_click';

export type AnalyticsProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: AnalyticsProps }) => void;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN?.trim() || '';
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '';

let initialized = false;

function loadScript(src: string, attrs: Record<string, string> = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.src = src;
  script.defer = true;
  script.async = true;
  for (const [k, v] of Object.entries(attrs)) {
    script.setAttribute(k, v);
  }
  document.head.appendChild(script);
}

/**
 * Loads configured analytics once on the client (no-op during SSR prerendering
 * and no-op when neither env var is set).
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  if (PLAUSIBLE_DOMAIN) {
    loadScript('https://plausible.io/js/script.js', {
      'data-domain': PLAUSIBLE_DOMAIN,
    });
  } else if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
  }
}

/**
 * Dispatches a lightweight custom event to whichever analytics provider is active.
 */
export function trackEvent(name: AnalyticsEventName, props: AnalyticsProps = {}): void {
  if (typeof window === 'undefined') return;

  if (PLAUSIBLE_DOMAIN && typeof window.plausible === 'function') {
    window.plausible(name, { props });
  } else if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', name, props);
  }
}
