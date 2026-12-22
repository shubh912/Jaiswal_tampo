// Shared SEO metadata and JSON-LD builders. This module is pure JavaScript so
// it can be imported by the React app (client-side head updates) and by
// scripts/postbuild-seo.mjs (static HTML shells, sitemap.xml, llms.txt).

import { BUSINESS, SERVICES, OG_IMAGE_PATH } from '../config/business.js';

export const ROUTES = {
  home: {
    key: 'home',
    path: '/',
    label: 'Home',
    title: 'Jaiswal Tempo Service Ayodhya | Tempo & Goods Transport',
    description:
      'Tempo and goods transportation in Ayodhya. JTS handles goods transport, house shifting, commercial goods and pickup service. Call +91 63062 81618.',
    h1: 'Reliable Tempo & Goods Transportation Service in Ayodhya',
    pageType: 'WebPage',
    ogType: 'website',
    priority: '1.0',
    changefreq: 'weekly',
    crumbs: [],
    shellPoints: [
      'Goods transportation, house shifting, commercial goods transportation and all types of pickup and tempo services.',
      'Based in Ayodhya (Faizabad), Uttar Pradesh — Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, PIN 224001.',
      'Call or WhatsApp +91 63062 81618. Bookings are confirmed by Jaiswal Tempo Service by call or WhatsApp.',
    ],
  },
  about: {
    key: 'about',
    path: '/about',
    label: 'About Us',
    title: 'About Jaiswal Tempo Service (JTS) | Ayodhya Tempo Service',
    description:
      'Learn about Jaiswal Tempo Service (JTS), an Ayodhya-based tempo and pickup service for goods transportation, house shifting and commercial loads.',
    h1: 'About Jaiswal Tempo Service',
    pageType: 'AboutPage',
    priority: '0.7',
    changefreq: 'monthly',
    crumbs: [{ name: 'About Us', path: '/about' }],
    shellPoints: [
      'Jaiswal Tempo Service (JTS) is a tempo and pickup service based in Ayodhya, Uttar Pradesh.',
      'Services: goods transportation, house shifting, commercial goods transportation and all types of pickup and tempo services.',
      'Tagline: Safe Journey... Our Priority...',
    ],
  },
  goods: {
    key: 'goods',
    path: '/goods-transportation',
    label: 'Goods Transportation',
    title: 'Goods Transportation in Ayodhya | Jaiswal Tempo Service',
    description:
      'Need goods transportation in Ayodhya? JTS moves household goods, furniture, shop stock and commercial consignments by tempo, pickup and mini truck. Call now.',
    h1: 'Goods Transportation in Ayodhya',
    pageType: 'WebPage',
    priority: '0.9',
    changefreq: 'monthly',
    crumbs: [{ name: 'Goods Transportation', path: '/goods-transportation' }],
    service: {
      name: 'Goods Transportation',
      type: 'Goods transportation',
      description:
        'Tempo, pickup and mini truck goods transportation in Ayodhya for household goods, furniture, shop stock and commercial consignments.',
    },
    shellPoints: [
      'Household goods, furniture, appliances, shop stock, cartons and commercial consignments.',
      'Vehicle suggested after understanding the quantity, size and route of your load.',
      'Call or WhatsApp +91 63062 81618 with pickup, destination, goods details and preferred date.',
    ],
  },
  house: {
    key: 'house',
    path: '/house-shifting',
    label: 'House Shifting',
    title: 'House Shifting in Ayodhya | Jaiswal Tempo Service',
    description:
      'Planning a house shift in Ayodhya? JTS arranges tempo and mini truck transport for furniture, appliances, boxes and household goods. Call +91 63062 81618.',
    h1: 'House Shifting in Ayodhya',
    pageType: 'WebPage',
    priority: '0.9',
    changefreq: 'monthly',
    crumbs: [{ name: 'House Shifting', path: '/house-shifting' }],
    service: {
      name: 'House Shifting',
      type: 'House shifting and household goods transport',
      description:
        'Tempo and mini truck transport for household goods, furniture and appliances during house shifting in Ayodhya.',
    },
    shellPoints: [
      'Furniture, appliances, boxes, utensils and other household goods moved by tempo or mini truck.',
      'Share your item list, floor details, addresses and preferred date for a suitable vehicle.',
      'Packing and loading help depends on your requirement and is confirmed on call.',
    ],
  },
  commercial: {
    key: 'commercial',
    path: '/commercial-transportation',
    label: 'Commercial Transportation',
    title: 'Commercial Goods Transportation in Ayodhya | JTS',
    description:
      'Commercial goods transportation in Ayodhya for shops, traders, offices and small businesses. Share your load, route and timing with Jaiswal Tempo Service.',
    h1: 'Commercial Goods Transportation in Ayodhya',
    pageType: 'WebPage',
    priority: '0.9',
    changefreq: 'monthly',
    crumbs: [{ name: 'Commercial Transportation', path: '/commercial-transportation' }],
    service: {
      name: 'Commercial Goods Transportation',
      type: 'Commercial goods transportation',
      description:
        'Commercial goods transportation in Ayodhya for shops, traders, offices and small businesses, from one-time consignments to regular requirements.',
    },
    shellPoints: [
      'Stock, cartons, shop fittings, office furniture and equipment for shops, traders, offices and small businesses.',
      'Share quantity, loading and delivery points and your time window so a suitable vehicle can be arranged.',
      'One-time and regular requirements are confirmed in advance on call or WhatsApp.',
    ],
  },
  pickup: {
    key: 'pickup',
    path: '/tempo-pickup-service',
    label: 'Tempo & Pickup Services',
    title: 'Tempo & Pickup Service in Ayodhya | Jaiswal Tempo Service',
    description:
      'Book a tempo or pickup in Ayodhya for small loads, single items, furniture, appliances and shop stock. Jaiswal Tempo Service — call or WhatsApp +91 63062 81618.',
    h1: 'Tempo & Pickup Services in Ayodhya',
    pageType: 'WebPage',
    priority: '0.9',
    changefreq: 'monthly',
    crumbs: [{ name: 'Tempo & Pickup Services', path: '/tempo-pickup-service' }],
    service: {
      name: 'Tempo & Pickup Services',
      type: 'Tempo and pickup transport service',
      description:
        'All types of pickup and tempo requirements in Ayodhya, including single items, small loads, market stock and short local trips.',
    },
    shellPoints: [
      'Single-item pickups, small household loads, shop stock and short local trips.',
      'Cargo three-wheeler, pickup, mini truck or larger truck suggested based on your load.',
      'Call or WhatsApp +91 63062 81618 to check availability for your date.',
    ],
  },
  areas: {
    key: 'areas',
    path: '/service-areas',
    label: 'Service Areas',
    title: 'Service Areas | Jaiswal Tempo Service, Ayodhya',
    description:
      'Jaiswal Tempo Service is based in Ayodhya (Faizabad), Uttar Pradesh. Check how service availability works for your pickup and destination locations.',
    h1: 'Tempo Service Areas Around Ayodhya',
    pageType: 'CollectionPage',
    priority: '0.8',
    changefreq: 'monthly',
    crumbs: [{ name: 'Service Areas', path: '/service-areas' }],
    shellPoints: [
      'Base location: Ayodhya (Faizabad), Uttar Pradesh — Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, PIN 224001.',
      'Service availability for other localities, nearby towns and outstation routes is confirmed on call or WhatsApp.',
      'Share your pickup and destination locations with JTS to check availability.',
    ],
  },
  contact: {
    key: 'contact',
    path: '/contact',
    label: 'Contact Us',
    title: 'Contact Jaiswal Tempo Service | Call +91 63062 81618',
    description:
      'Contact Jaiswal Tempo Service in Ayodhya by phone or WhatsApp on +91 63062 81618, or send an enquiry with your pickup, destination and goods details.',
    h1: 'Contact Jaiswal Tempo Service',
    pageType: 'ContactPage',
    priority: '0.9',
    changefreq: 'monthly',
    crumbs: [{ name: 'Contact Us', path: '/contact' }],
    shellPoints: [
      'Phone: +91 63062 81618 (tel:+916306281618)',
      'WhatsApp: https://wa.me/916306281618',
      'Address: Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, Faizabad (Ayodhya), Uttar Pradesh 224001.',
      'Business hours are not published yet — call or WhatsApp to confirm timings.',
    ],
  },
  privacy: {
    key: 'privacy',
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | Jaiswal Tempo Service',
    description:
      'How Jaiswal Tempo Service collects, uses and protects the information you share through the website enquiry form and WhatsApp.',
    h1: 'Privacy Policy',
    pageType: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
    crumbs: [{ name: 'Privacy Policy', path: '/privacy-policy' }],
  },
  terms: {
    key: 'terms',
    path: '/terms-and-conditions',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions | Jaiswal Tempo Service',
    description:
      'Terms and conditions for using the Jaiswal Tempo Service website and for making tempo, pickup and goods transport enquiries in Ayodhya.',
    h1: 'Terms & Conditions',
    pageType: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
    crumbs: [{ name: 'Terms & Conditions', path: '/terms-and-conditions' }],
  },
  owner: {
    key: 'owner',
    path: '/owner',
    label: 'Owner Dashboard',
    title: 'Owner Dashboard | Jaiswal Tempo Service',
    description: 'Private dashboard for the owner of Jaiswal Tempo Service.',
    h1: 'Owner Dashboard',
    pageType: 'WebPage',
    noindex: true,
    priority: '0.0',
    changefreq: 'yearly',
    crumbs: [],
  },
  notFound: {
    key: 'notFound',
    path: '/404',
    label: 'Page Not Found',
    title: 'Page Not Found | Jaiswal Tempo Service',
    description:
      'The page you are looking for could not be found. Visit the Jaiswal Tempo Service homepage or contact us on +91 63062 81618.',
    h1: 'Page Not Found',
    pageType: 'WebPage',
    noindex: true,
    priority: '0.0',
    changefreq: 'yearly',
    crumbs: [],
  },
};

// Indexable routes in sitemap order.
export const ROUTE_ORDER = [
  'home',
  'about',
  'goods',
  'house',
  'commercial',
  'pickup',
  'areas',
  'contact',
  'privacy',
  'terms',
];

export function routeUrl(siteUrl, path) {
  const base = String(siteUrl || '').replace(/\/$/, '');
  return path === '/' ? base + '/' : base + path;
}

export function absoluteImage(siteUrl, file) {
  return String(siteUrl || '').replace(/\/$/, '') + file;
}

export function businessNode(siteUrl, profile, areas = []) {
  const base = String(siteUrl).replace(/\/$/, '');
  const url = base + '/';
  const p = profile || {};
  const node = {
    '@type': ['LocalBusiness', 'Organization'],
    '@id': base + '/#business',
    name: p.name || BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    slogan: p.tagline || BUSINESS.tagline,
    description:
      'Jaiswal Tempo Service (JTS) is a tempo and pickup service based in Ayodhya, Uttar Pradesh, providing goods transportation, house shifting, commercial goods transportation and all types of pickup and tempo services.',
    url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteImage(base, '/images/jts-logo-jaiswal-tempo-service.png'),
      width: 360,
      height: 236,
    },
    image: [
      absoluteImage(base, '/images/jaiswal-tempo-service-banner-ayodhya-1600.webp'),
      absoluteImage(base, '/images/jts-tata-ace-mini-truck-ayodhya-850.webp'),
    ],
    telephone: p.phone || BUSINESS.phone,
    hasMap: p.maps_url || BUSINESS.mapsUrl,
    sameAs: [p.maps_url || BUSINESS.mapsUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: p.address_line || BUSINESS.address.line,
      addressLocality: p.address_locality || BUSINESS.address.locality,
      addressRegion: p.address_region || BUSINESS.address.region,
      postalCode: p.address_postal_code || BUSINESS.address.postalCode,
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'Place', name: 'Ayodhya, Uttar Pradesh, India' },
      ...(areas || [])
        .filter((a) => a && a.name && a.kind !== 'base')
        .map((a) => ({ '@type': 'Place', name: a.name })),
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: p.phone || BUSINESS.phone,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['Hindi', 'English'],
      },
    ],
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.name,
        url: absoluteImage(base, s.path),
      },
    })),
  };
  if (p.email) node.email = p.email;
  const hours = Array.isArray(p.hours) ? p.hours : [];
  if (hours.length) {
    node.openingHoursSpecification = hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'https://schema.org/' + h.day,
      opens: h.open,
      closes: h.close,
    }));
  }
  return node;
}

export function webSiteNode(siteUrl, profile) {
  const base = String(siteUrl).replace(/\/$/, '');
  return {
    '@type': 'WebSite',
    '@id': base + '/#website',
    url: base + '/',
    name: (profile && profile.name) || BUSINESS.name,
    inLanguage: 'en-IN',
    publisher: { '@id': base + '/#business' },
  };
}

export function breadcrumbNode(siteUrl, route) {
  const base = String(siteUrl).replace(/\/$/, '');
  const items = [{ name: 'Home', path: '/' }, ...(route.crumbs || [])];
  return {
    '@type': 'BreadcrumbList',
    '@id': routeUrl(base, route.path) + '#breadcrumb',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: routeUrl(base, item.path),
    })),
  };
}

export function serviceNode(siteUrl, route, profile) {
  const base = String(siteUrl).replace(/\/$/, '');
  const s = route.service;
  return {
    '@type': 'Service',
    '@id': routeUrl(base, route.path) + '#service',
    name: s.name,
    serviceType: s.type,
    description: s.description,
    url: routeUrl(base, route.path),
    provider: { '@id': base + '/#business' },
    areaServed: { '@type': 'Place', name: 'Ayodhya, Uttar Pradesh, India' },
  };
}

export function buildJsonLd(key, ctx) {
  const route = ROUTES[key];
  if (!route || route.noindex) return null;
  const siteUrl = String(ctx.siteUrl).replace(/\/$/, '');
  const profile = ctx.profile || {};
  const areas = ctx.areas || [];
  const url = routeUrl(siteUrl, route.path);
  const graph = [businessNode(siteUrl, profile, areas), webSiteNode(siteUrl, profile)];

  if (route.service) graph.push(serviceNode(siteUrl, route, profile));
  if (route.crumbs && route.crumbs.length) graph.push(breadcrumbNode(siteUrl, route));

  const page = {
    '@type': route.pageType || 'WebPage',
    '@id': url + '#webpage',
    url,
    name: route.title,
    description: route.description,
    isPartOf: { '@id': siteUrl + '/#website' },
    about: { '@id': siteUrl + '/#business' },
    inLanguage: 'en-IN',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteImage(siteUrl, OG_IMAGE_PATH),
    },
  };
  if (route.crumbs && route.crumbs.length) page.breadcrumb = { '@id': url + '#breadcrumb' };
  graph.push(page);

  return { '@context': 'https://schema.org', '@graph': graph };
}
