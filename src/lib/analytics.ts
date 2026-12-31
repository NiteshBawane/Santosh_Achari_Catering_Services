/**
 * Optional analytics bootstrapper (Google Tag & Meta Pixel).
 * Scripts only load when valid real IDs are provided via environment variables
 * (e.g., in Netlify Site Settings -> Environment Variables).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: Window['fbq'];
  }
}

const GA_ID_PATTERN = /^(G|AW|GT)-[A-Z0-9]{4,20}$/;
const META_PIXEL_PATTERN = /^[0-9]{10,20}$/;

function loadGoogleTag(measurementId: string) {
  if (!GA_ID_PATTERN.test(measurementId)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

function loadMetaPixel(pixelId: string) {
  if (!META_PIXEL_PATTERN.test(pixelId)) return;
  if (window.fbq) return;

  const fbq: NonNullable<Window['fbq']> = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue?.push(args);
    }
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

export function initAnalytics() {
  const gaId = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
  const metaPixelId = (import.meta.env.VITE_META_PIXEL_ID || '').trim();

  if (gaId) {
    loadGoogleTag(gaId);
  }
  if (metaPixelId) {
    loadMetaPixel(metaPixelId);
  }
}
