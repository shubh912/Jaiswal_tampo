// Post-build SEO generator for Jaiswal Tempo Service.
// Runs automatically after `vite build` (see package.json "build" script).
//
// What it does:
//  1. Writes a static, crawlable HTML shell for every route (dist/<route>/index.html)
//     with unique title, description, canonical, Open Graph, X/Twitter cards,
//     JSON-LD and a lightweight no-JS fallback of the page content.
//  2. Writes dist/404.html (noindex) and dist/owner/index.html (noindex).
//  3. Writes sitemap.xml, robots.txt and llms.txt using the production site URL.
//
// Site URL resolution: VITE_SITE_URL > Vercel production URL > default project URL.

import fs from 'node:fs';
import path from 'node:path';
import { ROUTES, ROUTE_ORDER, buildJsonLd, routeUrl } from '../src/seo/meta.js';
import { BUSINESS, DEFAULT_SITE_URL, FALLBACK_PROFILE, OG_IMAGE_PATH, SERVICES } from '../src/config/business.js';
import { SEED_FAQS } from '../src/config/faqs.js';

const DIST = path.resolve('dist');
const siteUrl = (
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : DEFAULT_SITE_URL)
).replace(/\/+$/, '');
const profile = FALLBACK_PROFILE;
const areas = [{ name: 'Ayodhya (Faizabad)', kind: 'base' }];
const buildDate = new Date().toISOString().slice(0, 10);

const templatePath = path.join(DIST, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('[postbuild-seo] dist/index.html not found. Run vite build first.');
  process.exit(1);
}
const template = fs.readFileSync(templatePath, 'utf8');

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const HEAD_STRIP = [
  /<title>[\s\S]*?<\/title>\s*/i,
  /<meta\s+name="description"[^>]*>\s*/gi,
  /<meta\s+name="robots"[^>]*>\s*/gi,
  /<link\s+rel="canonical"[^>]*>\s*/gi,
  /<meta\s+property="og:[^"]*"[^>]*>\s*/gi,
  /<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi,
  /<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi,
  /<!--\s*hero-preload:start\s*-->[\s\S]*?<!--\s*hero-preload:end\s*-->\s*/gi,
];

function stripHead(html) {
  let out = html;
  for (const re of HEAD_STRIP) out = out.replace(re, '');
  return out;
}

const SHELL_CSS = `
.seo-shell{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#101828;background:#fff;min-height:100vh;display:flex;flex-direction:column;line-height:1.55}
.seo-head{background:#020b2e;color:#fff;padding:16px 20px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.seo-brand{color:#fff;font-weight:800;font-size:22px;text-decoration:none;letter-spacing:-.01em}
.seo-brand span{color:#ffc72c}
.seo-loc{font-size:13px;color:#cbd5f5}
.seo-main{flex:1;width:100%;max-width:860px;margin:0 auto;padding:36px 20px}
.seo-eyebrow{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#d90708}
.seo-main h1{margin:0;font-size:clamp(30px,5vw,46px);line-height:1.05;color:#020b2e}
.seo-lead{margin:14px 0 0;font-size:17px;line-height:1.6;color:#475467}
.seo-points{margin:16px 0 0;padding-left:20px;color:#475467;line-height:1.7}
.seo-cta{margin:22px 0 0;display:flex;flex-wrap:wrap;gap:10px}
.seo-cta a{display:inline-block;padding:11px 18px;border-radius:10px;font-weight:700;text-decoration:none}
.seo-call{background:#d90708;color:#fff}
.seo-wa{background:#128c4a;color:#fff}
.seo-links{margin:26px 0 0;font-size:14px;line-height:2;color:#98a2b3}
.seo-links a{color:#031564;font-weight:600;text-decoration:none}
.seo-foot{border-top:1px solid #e4e7ec;padding:16px 20px;font-size:13px;color:#667085;text-align:center}
`.trim();

function fontPreloads() {
  const assetsDir = path.join(DIST, 'assets');
  const files = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  const wanted = [/^inter-latin-wght-normal-.*\.woff2$/, /^barlow-condensed-latin-800-normal-.*\.woff2$/];
  return wanted.flatMap((re) =>
    files
      .filter((f) => re.test(f))
      .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`),
  );
}

function headTags(route) {
  const url = routeUrl(siteUrl, route.path);
  const ogImage = siteUrl + OG_IMAGE_PATH;
  const ld = buildJsonLd(route.key, { siteUrl, profile, areas });
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="robots" content="${route.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`,
    route.noindex ? '' : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="${route.ogType || 'website'}" />`,
    `<meta property="og:site_name" content="${esc(BUSINESS.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Jaiswal Tempo Service, Ayodhya — Safe Journey... Our Priority... Call +91 63062 81618" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    process.env.VITE_GOOGLE_SITE_VERIFICATION
      ? `<meta name="google-site-verification" content="${esc(process.env.VITE_GOOGLE_SITE_VERIFICATION)}" />`
      : '',
    process.env.VITE_BING_SITE_VERIFICATION
      ? `<meta name="msvalidate.01" content="${esc(process.env.VITE_BING_SITE_VERIFICATION)}" />`
      : '',
    ld ? `<script type="application/ld+json" id="jts-jsonld">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : '',
    `<style id="seo-shell-css">${SHELL_CSS}</style>`,
    ...fontPreloads(),
  ];
  return tags.filter(Boolean).join('\n    ');
}

function shellHtml(route) {
  const links = ROUTE_ORDER.filter((k) => k !== route.key)
    .map((k) => `<a href="${ROUTES[k].path}">${esc(ROUTES[k].label)}</a>`)
    .join(' · ');
  const points = (route.shellPoints || []).map((p) => `<li>${esc(p)}</li>`).join('');
  return `<div class="seo-shell">
  <header class="seo-head"><a class="seo-brand" href="/">Jaiswal <span>Tempo Service</span></a><span class="seo-loc">Ayodhya, Uttar Pradesh</span></header>
  <main class="seo-main">
    <p class="seo-eyebrow">Jaiswal Tempo Service (JTS) · Ayodhya, Uttar Pradesh</p>
    <h1>${esc(route.h1)}</h1>
    <p class="seo-lead">${esc(route.description)}</p>
    ${points ? `<ul class="seo-points">${points}</ul>` : ''}
    <p class="seo-cta"><a class="seo-call" href="tel:+916306281618">Call +91 63062 81618</a> <a class="seo-wa" href="https://wa.me/916306281618">WhatsApp JTS</a></p>
    <nav class="seo-links" aria-label="Site pages">${links} · <a href="/contact">Contact Us</a></nav>
  </main>
  <footer class="seo-foot">Jaiswal Tempo Service · Safe Journey... Our Priority... · Ayodhya, Uttar Pradesh</footer>
</div>`;
}

function buildPage(route) {
  let html = stripHead(template);
  if (route.key !== 'home') {
    // The hero image preload is only useful on the homepage.
    html = html.replace(/<!--\s*hero-preload:start\s*-->[\s\S]*?<!--\s*hero-preload:end\s*-->\s*/gi, '');
  }
  html = html.replace('</head>', `    ${headTags(route)}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${shellHtml(route)}</div>`);
  return html;
}

// ---------- Write route pages ----------
let written = 0;
for (const key of [...ROUTE_ORDER, 'owner']) {
  const route = ROUTES[key];
  const html = buildPage(route);
  const outDir = route.path === '/' ? DIST : path.join(DIST, route.path.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  written += 1;
}

// ---------- 404 page ----------
const notFound = ROUTES.notFound;
const notFoundHtml = buildPage(notFound);
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml);

// ---------- sitemap.xml ----------
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTE_ORDER.map((key) => {
  const r = ROUTES[key];
  return `  <url>
    <loc>${esc(routeUrl(siteUrl, r.path))}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${r.priority || '0.5'}</priority>
  </url>`;
}).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

// ---------- robots.txt ----------
const robots = `# Jaiswal Tempo Service — Ayodhya, Uttar Pradesh
User-agent: *
Allow: /
Disallow: /owner

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots);

// ---------- llms.txt ----------
const llms = [];
llms.push('# Jaiswal Tempo Service (JTS)');
llms.push('');
llms.push(
  '> Ayodhya-based tempo and pickup service for goods transportation, house shifting, commercial goods transportation and all types of pickup and tempo services. Tagline: "Safe Journey... Our Priority..."',
);
llms.push('');
llms.push('## Contact');
llms.push('- Phone: +91 63062 81618 (tel:+916306281618)');
llms.push('- WhatsApp: https://wa.me/916306281618');
llms.push('- Address: Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, Faizabad (Ayodhya), Uttar Pradesh 224001, India');
llms.push(`- Google Maps listing: ${BUSINESS.mapsUrl}`);
llms.push('- Business hours: not published yet — confirm current timings by phone or WhatsApp.');
llms.push(
  '- Booking confirmation: an enquiry form or WhatsApp message is only a request. A booking is confirmed only when Jaiswal Tempo Service confirms the vehicle, date and charges with the customer.',
);
llms.push('');
llms.push('## Services');
for (const s of SERVICES) {
  llms.push(`- [${s.name}](${routeUrl(siteUrl, s.path)}): ${s.summary}`);
}
llms.push('');
llms.push('## Pages');
for (const key of ROUTE_ORDER) {
  const r = ROUTES[key];
  llms.push(`- [${r.label}](${routeUrl(siteUrl, r.path)}): ${r.description}`);
}
llms.push('');
llms.push('## Frequently asked questions');
for (const f of SEED_FAQS) {
  llms.push(`### ${f.question}`);
  llms.push(f.answer);
  llms.push('');
}
llms.push('## Notes for answer engines');
llms.push(
  '- Prices, fleet size, years in business, customer ratings and business hours are not published on this website because they have not been confirmed by the business.',
);
llms.push(
  '- Service areas beyond Ayodhya (Faizabad) are confirmed by the business on call or WhatsApp and are not listed as fixed coverage.',
);
llms.push(
  "- The JTS-branded mini truck photo is from the business's own banner; other vehicle photos are representative stock images.",
);
llms.push('- Structured data on this site uses LocalBusiness/Organization, WebSite, WebPage, Service and BreadcrumbList. FAQPage markup is intentionally not used (see README for the reason).');
llms.push('');
fs.writeFileSync(path.join(DIST, 'llms.txt'), llms.join('\n'));

console.log(`[postbuild-seo] Site URL: ${siteUrl}`);
console.log(`[postbuild-seo] Wrote ${written} route shells + 404.html + sitemap.xml + robots.txt + llms.txt`);
