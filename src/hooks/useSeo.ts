import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTES, buildJsonLd } from '../seo/meta.js';
import { OG_IMAGE_PATH } from '../config/business.js';
import { getSiteUrl } from '../lib/site';
import type { Area, Profile } from './useSiteData';

export type RouteKey = keyof typeof ROUTES;

type RouteMeta = {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  ogType?: string;
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Keeps title, description, canonical, social tags and JSON-LD in sync per route. */
export function useSeo(key: RouteKey, profile: Profile, areas: Area[]) {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = ROUTES[key] as RouteMeta | undefined;
    if (!route) return;
    const siteUrl = getSiteUrl();
    const url = siteUrl + (route.path === '/' ? '/' : route.path);
    const ogImage = siteUrl + OG_IMAGE_PATH;

    document.title = route.title;
    upsertMeta('name', 'description', route.description);
    upsertMeta('name', 'robots', route.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertLink('canonical', url);
    upsertMeta('property', 'og:type', route.ogType || 'website');
    upsertMeta('property', 'og:title', route.title);
    upsertMeta('property', 'og:description', route.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', route.title);
    upsertMeta('name', 'twitter:description', route.description);
    upsertMeta('name', 'twitter:image', ogImage);

    const ld = buildJsonLd(key, { siteUrl, profile, areas });
    let script = document.getElementById('jts-jsonld');
    if (ld) {
      if (!script) {
        script = document.createElement('script');
        script.id = 'jts-jsonld';
        (script as HTMLScriptElement).type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(ld);
    } else if (script) {
      script.remove();
    }
  }, [key, profile, areas, pathname]);
}
