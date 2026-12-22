import { DEFAULT_SITE_URL } from '../config/business.js';

/** Canonical site origin used for client-side canonical URLs and JSON-LD. */
export function getSiteUrl(): string {
  const env = (import.meta as unknown as { env?: Record<string, string> }).env || {};
  if (env.VITE_SITE_URL) return String(env.VITE_SITE_URL).replace(/\/$/, '');
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/$/, '');
  }
  return DEFAULT_SITE_URL;
}
