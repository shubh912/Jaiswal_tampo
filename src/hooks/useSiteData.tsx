import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { FALLBACK_PROFILE } from '../config/business.js';
import type { Hour } from '../lib/format';

export type Profile = {
  id?: number;
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address_line: string;
  address_locality: string;
  address_region: string;
  address_postal_code: string;
  maps_url: string;
  hours: Hour[];
  hours_note: string;
};

export type Area = {
  id: number;
  name: string;
  kind: string;
  note: string | null;
  sort_order: number;
  is_published: boolean;
};

export type Vehicle = {
  id: number;
  name: string;
  description: string | null;
  image_url: string;
  alt_text: string | null;
  sort_order: number;
  is_published: boolean;
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_published: boolean;
};

export type Testimonial = {
  id: number;
  author_name: string;
  location: string | null;
  rating: number | null;
  quote: string;
  is_published: boolean;
  created_at: string;
};

type SiteState = {
  profile: Profile;
  areas: Area[];
  vehicles: Vehicle[];
  faqs: Faq[];
  testimonials: Testimonial[];
  loading: boolean;
  error: string | null;
};

type SiteContextValue = SiteState & { refresh: () => Promise<void> };

const SiteContext = createContext<SiteContextValue | null>(null);

function cleanHours(value: unknown): Hour[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (h): h is Hour =>
        Boolean(h) &&
        typeof h.day === 'string' &&
        typeof h.open === 'string' &&
        typeof h.close === 'string',
    )
    .map((h) => ({ day: h.day, open: h.open, close: h.close }));
}

export function mergeProfile(raw: Partial<Profile> | null | undefined): Profile {
  const base = FALLBACK_PROFILE as Profile;
  const r = raw || {};
  const pick = (key: keyof Profile) => {
    const v = (r as Record<string, unknown>)[key];
    if (v === null || v === undefined) return (base as unknown as Record<string, unknown>)[key];
    if (typeof v === 'string' && v.trim() === '' && (base as unknown as Record<string, unknown>)[key]) {
      return (base as unknown as Record<string, unknown>)[key];
    }
    return v;
  };
  return {
    id: 1,
    name: String(pick('name')),
    tagline: String(pick('tagline')),
    phone: String(pick('phone')),
    whatsapp: String(pick('whatsapp')),
    email: String(r.email ?? base.email ?? ''),
    address_line: String(pick('address_line')),
    address_locality: String(pick('address_locality')),
    address_region: String(pick('address_region')),
    address_postal_code: String(pick('address_postal_code')),
    maps_url: String(pick('maps_url')),
    hours: cleanHours(r.hours),
    hours_note: String(r.hours_note ?? ''),
  };
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SiteState>({
    profile: FALLBACK_PROFILE as Profile,
    areas: [],
    vehicles: [],
    faqs: [],
    testimonials: [],
    loading: true,
    error: null,
  });

  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await fetch('/api/site', { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setState({
        profile: mergeProfile(data.profile),
        areas: Array.isArray(data.areas) ? data.areas : [],
        vehicles: Array.isArray(data.vehicles) ? data.vehicles : [],
        faqs: Array.isArray(data.faqs) ? data.faqs : [],
        testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
        loading: false,
        error: null,
      });
    } catch (err) {
      console.error('Site data fetch failed:', err);
      setState((s) => ({
        ...s,
        loading: false,
        error: 'Live business information could not be loaded right now. Please call or WhatsApp +91 63062 81618.',
      }));
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo<SiteContextValue>(() => ({ ...state, refresh }), [state, refresh]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSiteData(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
