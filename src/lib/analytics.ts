// Optional GA4 integration. Nothing is loaded unless VITE_GA4_ID is set at
// build time, so the site stays script-light by default.

type Gtag = (...args: unknown[]) => void;

function gaId(): string {
  const env = (import.meta as unknown as { env?: Record<string, string> }).env || {};
  return env.VITE_GA4_ID || '';
}

export function initAnalytics(): void {
  const id = gaId();
  if (!id || typeof document === 'undefined') return;
  if (document.getElementById('jts-ga4')) return;
  const script = document.createElement('script');
  script.id = 'jts-ga4';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  const gtag: Gtag = (...args: unknown[]) => {
    w.dataLayer!.push(args);
  };
  w.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id, { anonymize_ip: true });
}

export function trackPageView(path: string): void {
  const id = gaId();
  const w = window as unknown as { gtag?: Gtag };
  if (!id || typeof w.gtag !== 'function') return;
  w.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
