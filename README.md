# Jaiswal Tempo Service (JTS) — Ayodhya, Uttar Pradesh

Production-ready business website for **Jaiswal Tempo Service (JTS)**, a tempo and pickup service based in Ayodhya, Uttar Pradesh, India.

- **Phone / WhatsApp:** +91 63062 81618 (`tel:+916306281618`, `https://wa.me/916306281618`)
- **Tagline:** “Safe Journey... Our Priority...”
- **Services:** Goods Transportation · House Shifting · Commercial Goods Transportation · All Types of Pickup / Tempo Services
- **Google Maps listing:** https://maps.app.goo.gl/Q8eydVXuhHzCV3zp8?g_st=aw
- **Address (from the Google Maps listing):** Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, Faizabad (Ayodhya), Uttar Pradesh 224001

The site is a fast, accessible, SEO-focused React application with a Supabase-backed content system, a secure enquiry pipeline that prepares a formatted WhatsApp message, and a private owner dashboard for adding information the business has not published yet.

---

## 1. What is in this project

### Public pages (clean slugs, server-rendered HTML shells for crawlers)

| Page | Path |
| --- | --- |
| Home | `/` |
| About Us | `/about` |
| Goods Transportation | `/goods-transportation` |
| House Shifting | `/house-shifting` |
| Commercial Transportation | `/commercial-transportation` |
| Tempo & Pickup Services | `/tempo-pickup-service` |
| Service Areas | `/service-areas` |
| Contact Us | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-and-conditions` |
| Owner Dashboard (noindex) | `/owner` |
| Custom 404 | any unknown URL (`404.html`, noindex) |

### Features

- **Home page:** headline “Reliable Tempo & Goods Transportation Service in Ayodhya”, service cards, prominent Call Now / WhatsApp buttons, reasons to choose JTS, 4-step booking process, vehicle gallery (database-driven), service-area coverage + Google Maps integration, genuine-only testimonials, FAQs, final booking CTA and footer.
- **Enquiry form** (`/contact#enquiry`): name, phone, service, pickup location, destination, goods description, preferred date and additional requirements. Client + server validation, sanitisation, honeypot, time-trap and database-backed rate limiting (3 enquiries per 10 minutes per hashed IP). On success the enquiry is stored, a reference number (`JTS-0001`) is issued and a **formatted WhatsApp message** with all entered details is generated and opened (with a manual button + copy button as fallback). The success panel states clearly that **the booking is not confirmed until JTS confirms it**.
- **Sticky mobile call / WhatsApp / Enquire bar** on phones and small tablets.
- **Google Maps integration** with a click-to-load facade (no third-party map scripts until the visitor asks for the map) and a direct “Open in Google Maps” link.
- **Owner dashboard** (`/owner`): enquiries inbox with status workflow (New → Contacted → Closed) and call/WhatsApp shortcuts, testimonials manager (publish only genuine feedback), business information editor (phone, WhatsApp, email, address, Maps link, opening hours per day, hours note), service areas manager and gallery manager with image upload to Supabase Storage.
- **Automatic fallbacks:** the header/footer always show the verified phone number, tagline and address even if the API is temporarily unavailable; data-driven sections show skeletons while loading and a friendly retry state on error.

### What is intentionally *not* published (no fabricated information)

The following have **not** been confirmed by the business, so they are not invented anywhere on the site. Each is easy for the owner to add later:

| Missing detail | Current behaviour | How the owner adds it |
| --- | --- | --- |
| Business hours | Shows “Business hours not published yet — call or WhatsApp to confirm timings.” JSON-LD omits `openingHoursSpecification`. | Owner Dashboard → Business info → Business hours |
| Email address | Not shown | Owner Dashboard → Business info → Email |
| Service areas beyond the base | Only “Ayodhya (Faizabad)” is listed, marked as the base. The site explains that other areas are confirmed on call. | Owner Dashboard → Service areas |
| Customer reviews | Section shows an honest “No customer reviews published yet” message with a WhatsApp feedback link. No review/rating schema is emitted. | Owner Dashboard → Testimonials (publish genuine feedback only) |
| Fleet size, prices, years in business, awards, guarantees | Not mentioned anywhere. Prices are answered as “depends on vehicle, distance, goods and loading help — shared on call/WhatsApp”. | Editorial content change (see §9) |
| Geo coordinates | Not used. Maps link + address are used instead. | — |

The JTS-branded truck photo and the business banner are the owner's own artwork. Other vehicle photos are representative stock images (Pexels) and the gallery states this explicitly.

---

## 2. Tech stack

- **Vite 7 + React 19 + TypeScript**, **Tailwind CSS v4** (design tokens in `src/index.css`)
- **React Router 7** (route-level code splitting; Home is eager, other pages lazy)
- **lucide-react** icons, self-hosted fonts (`Barlow Condensed` for display, `Inter Variable` for body) via `@fontsource`
- **Supabase** (Postgres + Auth + Storage) accessed through Vercel serverless functions in `api/` using `@supabase/supabase-js` (no ORM, no direct `pg` access)
- **Static SEO shells** generated at build time by `scripts/postbuild-seo.mjs`
- **Python + Pillow** for the image pipeline, **Playwright** for the OG image and end-to-end tests

No paid third-party services are required. No API keys are needed at runtime beyond Supabase.

---

## 3. Project structure

```
api/                         Vercel serverless functions
  db-client.js               Pre-configured Supabase service-role client (do not overwrite)
  db-wake.js                 Database wake helper (do not overwrite)
  site.js                    GET aggregated public content
  enquiries.js               POST public enquiry; GET/PUT/DELETE owner
  profile.js                 GET/PUT business profile (owner)
  testimonials.js            GET public published; CRUD owner
  service-areas.js           GET public published; CRUD owner
  vehicles.js                GET public published; CRUD owner
  upload.js                  Owner image upload to the `site-media` bucket
src/
  App.tsx, main.tsx          Router + entry
  index.css                  Tailwind v4 theme tokens, component classes, reveal animation
  config/business.js         Verified business constants + services + fallback profile
  config/faqs.js             Canonical FAQ content (seed + llms.txt source)
  seo/meta.js                Route metadata + JSON-LD builders (shared with postbuild)
  lib/                       format, validation, whatsapp messages, api fetch, analytics, supabase
  contexts/AuthContext.tsx   Owner auth session (loaded only with the /owner chunk)
  hooks/                     useSiteData (site content context), useSeo (head management)
  components/                Header, Footer, MobileCallBar, Layout, PageHero, Picture, Reveal,
                             EnquiryForm, MapEmbed, VehicleGallery, TestimonialsSection,
                             ServiceAreaSection, FaqAccordion/FaqSection, CtaBand, Aside, Content…
  pages/                     Home, About, 4 service pages, ServiceAreas, Contact, PrivacyPolicy,
                             Terms, Owner, NotFound
scripts/
  build_images.py            Crops/optimises all photos into AVIF + WebP sets (public/images)
  make_og.py + og-template   Renders public/og/jaiswal-tempo-service-ayodhya.jpg (1200×630)
  postbuild-seo.mjs          Static route shells, 404, sitemap.xml, robots.txt, llms.txt, font preloads
tests/
  e2e_check.py               Live end-to-end checks (routes, SEO, form, owner, axe, mobile)
  perf_check.py              Throttled mobile performance probe
public/
  favicon.svg, robots.txt, images/, og/
.env.example                 Environment variable template (no secrets)
```

---

## 4. Getting started

```bash
npm install
cp .env.example .env         # fill in Supabase values for local API/owner work
npm run dev                  # Vite dev server (API routes run on Vercel, not in `vite dev`)
npm run build                # tsc + vite build + postbuild-seo (static shells, sitemap, robots, llms.txt)
npm run preview              # preview the production build
```

> In `npm run dev` the `/api/*` endpoints are not served, so data-driven sections show their error/retry state and the header/footer use the verified fallback profile. Use `vercel dev` or a deployment to exercise the API locally.

Useful scripts:

| Script | Purpose |
| --- | --- |
| `npm run build` | Type-check, bundle, then generate static SEO shells + sitemap/robots/llms.txt |
| `npm run images` | Rebuild AVIF/WebP image sets from `assets-src/` (Pillow) |
| `python3 scripts/make_og.py` | Re-render the Open Graph image |
| `npm run seo` | Re-run only the postbuild SEO step (after `vite build`) |
| `python3 tests/e2e_check.py --base <url>` | Full live end-to-end test suite |
| `python3 tests/perf_check.py --base <url>` | Throttled mobile performance probe |

---

## 5. Environment variables

See `.env.example`. Nothing secret is committed.

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | build time | Canonical production URL for canonical tags, OG URLs, sitemap, robots, llms.txt and JSON-LD. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when this is unset. Set it when you attach a custom domain. |
| `VITE_GA4_ID` | build time | Optional GA4 measurement ID (`G-XXXXXXXXXX`). If empty, **no analytics script is loaded**. |
| `VITE_GOOGLE_SITE_VERIFICATION` | build time | Optional Google Search Console HTML-tag verification code (written into static HTML). |
| `VITE_BING_SITE_VERIFICATION` | build time | Optional Bing Webmaster Tools `msvalidate.01` code. |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | build time (browser) | Used by the owner login on `/owner`. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | server | Used by the pre-configured `api/db-client.js`. |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | Used by `api/db-client.js`. **Never** prefix with `VITE_` or `NEXT_PUBLIC_`. |
| `ENQUIRY_SALT` | server | Optional salt for hashing IP addresses in the enquiry rate limiter. |

---

## 6. Database (Supabase)

Six tables, created via the Supabase tools and protected with Row Level Security:

| Table | Purpose | Public access (RLS) |
| --- | --- | --- |
| `business_profile` | Single row (`id = 1`) with name, tagline, phone, WhatsApp, email, address, Maps URL, `hours` (JSONB array of `{day, open, close}`), `hours_note` | SELECT only |
| `service_areas` | `name`, `kind` (`base`/`locality`/`route`), `note`, `sort_order`, `is_published` | SELECT where `is_published = true` |
| `vehicles` | Gallery: `name`, `description`, `image_url`, `alt_text`, `sort_order`, `is_published` | SELECT where `is_published = true` |
| `faqs` | `question`, `answer`, `category` (`general`, `booking`, `goods`, `house-shifting`, `commercial`, `pickup`), `sort_order`, `is_published` | SELECT where `is_published = true` |
| `testimonials` | `author_name`, `location`, `rating` (1–5 or null), `quote`, `is_published`, `created_at` | SELECT where `is_published = true` |
| `enquiries` | Customer enquiries: `name`, `phone`, `phone_e164`, `service`, `pickup`, `destination`, `goods`, `preferred_date`, `requirements`, `status` (`new`/`contacted`/`closed`), `source`, `ip_hash`, `created_at` | **No direct access** (deny-all policy) — only the serverless functions with the service-role key can read/write |

All writes go through the API routes. Owner-only routes verify the Supabase access token (`Authorization: Bearer <token>`) with `supabase.auth.getUser(token)`.

**Storage:** public bucket `site-media` (max 4 MB; JPG, PNG, WebP, AVIF) for owner-uploaded gallery images.

**Seeded data:** verified business profile, base service area (Ayodhya/Faizabad), 5 gallery items, 17 FAQs, **zero testimonials** (genuine reviews only).

### Owner account

A single owner account is provisioned in Supabase Auth:

- **Email:** `owner@jaiswaltemposervice.in`
- **Password:** `JtsAyodhya@2026`

> Change this password in Supabase → Authentication → Users before sharing the site publicly, and keep public sign-ups disabled (Authentication → Providers → Email → disable “Allow new users to sign up”). The website has no sign-up UI; any authenticated Supabase user is treated as the owner, so the account list must stay limited to the owner.

---

## 7. SEO implementation

### Per-route static HTML shells

`scripts/postbuild-seo.mjs` runs after `vite build` and writes `dist/<route>/index.html` for every route with:

- unique `<title>`, meta description, canonical URL, robots directive
- Open Graph (`og:*`, `en_IN`, 1200×630 image) and X/Twitter card tags
- a JSON-LD `@graph`
- a lightweight, styled no-JS fallback containing the H1, description, key facts, `tel:` / `wa.me` links and internal links
- font preloads for the two key self-hosted fonts

React replaces the shell on load, and `useSeo` keeps title, description, canonical, social tags and JSON-LD in sync during client-side navigation. Unknown URLs serve `404.html` with `noindex`.

### Structured data (JSON-LD)

| Page type | Nodes |
| --- | --- |
| All indexable pages | `LocalBusiness` + `Organization` (single entity, `@id: /#business`), `WebSite` |
| Home | `WebPage` + `LocalBusiness/Organization` with `makesOffer` (4 `Offer` → `Service`), `contactPoint`, `PostalAddress`, `hasMap`, `sameAs` (Google Maps listing), `areaServed` |
| Service pages | `Service` (provider → `#business`, `areaServed` Ayodhya) + `WebPage` + `BreadcrumbList` |
| About / Contact / Service Areas | `AboutPage` / `ContactPage` / `CollectionPage` + `BreadcrumbList` |
| Privacy / Terms | `WebPage` + `BreadcrumbList` |

Deliberate choices:

- **No `FAQPage` markup.** Under Google's current FAQ rich-result guidance, FAQ rich results are only shown for well-known authoritative government and health sites. A local transport business is not eligible, so the FAQ content is published as semantic HTML with concise answers (useful for visitors and answer engines) without ineligible markup. If Google's guidance changes, FAQPage JSON-LD can be added in `src/seo/meta.js`.
- **No `Review` / `AggregateRating` markup.** There are no verified reviews, and self-serving reviews on a LocalBusiness site are not eligible for Google review snippets.
- **No `geo` coordinates** (not verified) and **no `openingHoursSpecification`** until the owner publishes hours.
- `MovingCompany` and other transport-specific types are not used because the business is a general tempo/pickup and goods transport service; `LocalBusiness` + `Service` describes it accurately.

### Other SEO assets

- `sitemap.xml` (10 indexable pages, `lastmod`, `changefreq`, `priority`), `robots.txt` (disallows `/owner`, references the sitemap), `llms.txt` (structured business summary, services, pages, FAQs and notes for AI answer engines)
- Clean slugs, one H1 per page, question-based H2s, contextual internal links, breadcrumbs (visible + `BreadcrumbList`)
- Descriptive image filenames (`indian-trucks-highway-sunset-ayodhya-tempo-940.webp`, `jts-tata-ace-mini-truck-ayodhya-850.webp` …) and descriptive alt text
- Semantic HTML landmarks, skip link, `lang="en-IN"`, `theme-color`

---

## 8. Deployment

### Vercel (recommended, free Hobby plan)

1. Push the repository to GitHub/GitLab.
2. In Vercel, **Add New → Project** and import the repository. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (defaults are detected).
3. Add environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (owner login)
   - optional: `VITE_SITE_URL`, `VITE_GA4_ID`, `VITE_GOOGLE_SITE_VERIFICATION`, `VITE_BING_SITE_VERIFICATION`, `ENQUIRY_SALT`
4. Deploy. Vercel runs `npm run build`, which also generates the static route shells, `sitemap.xml`, `robots.txt` and `llms.txt` using the production URL (`VERCEL_PROJECT_PRODUCTION_URL`) or `VITE_SITE_URL`.
5. **Custom domain:** Project → Settings → Domains → add the domain (e.g. `jaiswaltemposervice.in`), set DNS as instructed, then set `VITE_SITE_URL=https://your-domain` and redeploy so canonicals, OG URLs, sitemap and JSON-LD use the custom domain. HTTPS is automatic.

Notes: every route is a real directory with `index.html`, so deep links work without rewrites; `404.html` handles unknown paths; `/owner` is served with `noindex` and disallowed in `robots.txt`.

### Other free hosting options

- **Cloudflare Pages / Netlify:** the static site (`dist/`) deploys as-is, but the `api/` folder is written for Vercel's Node serverless functions. To use another host you must port the six route handlers to that platform's function format (Cloudflare Pages Functions or Netlify Functions) and set the same environment variables. The handlers are small, plain `fetch`/Supabase calls, so porting is straightforward.
- **Static-only host (GitHub Pages, etc.):** pages will render with the verified fallback profile, but the enquiry form, owner dashboard and database-driven sections need the API.

---

## 9. Post-launch setup

### Google Search Console

1. Go to https://search.google.com/search-console → **Add property** → **Domain** (recommended, DNS verification) or **URL prefix**.
2. If you prefer the HTML-tag method, copy the `content` value and set `VITE_GOOGLE_SITE_VERIFICATION` in Vercel, then redeploy (the meta tag is written into every static page). The HTML-file method also works: place the downloaded file in `public/` and redeploy.
3. **Sitemaps** → submit `https://your-domain/sitemap.xml`.
4. Use **URL Inspection → Test live URL → View tested page** to confirm the rendered HTML, and **Request indexing** for the home page and the four service pages.
5. Check **Page indexing** and **Core Web Vitals** reports after a few weeks.

### Bing Webmaster Tools

1. Go to https://www.bing.com/webmasters → **Add site** (you can import from Google Search Console).
2. Optionally set `VITE_BING_SITE_VERIFICATION` (meta tag) or upload the provided XML file to `public/`.
3. Submit `https://your-domain/sitemap.xml`. Bing also powers some AI assistants and Copilot citations, so keep `llms.txt` and the page content accurate.

### Google Analytics 4 (optional)

1. Create a GA4 property and copy the measurement ID (`G-XXXXXXXXXX`).
2. Set `VITE_GA4_ID` in Vercel and redeploy. The GA script loads only when this variable is set; page views are tracked on route changes (`src/lib/analytics.ts`).
3. If you enable GA4, update the “Cookies and analytics” section of the Privacy Policy if you add any other tracking.

### Google Business Profile — linking this website

1. Open https://business.google.com and find the listing **Jaiswal Tempo Service** (Ayodhya).
2. **Edit profile → Contact → Website** → paste the live website URL (the custom domain once connected) → **Apply/Save**.
3. While there, confirm or correct: business hours (then add the same hours in the Owner Dashboard), service areas, services list, and the primary category (e.g. “Trucking company” / “Moving company” / “Transportation service” as appropriate).
4. Make sure the **name, address and phone number (NAP)** on Google Business Profile match the website exactly: *Jaiswal Tempo Service*, *Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, Faizabad (Ayodhya), Uttar Pradesh 224001*, *+91 63062 81618*.
5. Add the website link to Google Maps listing photos/description if desired, and use the **Google Maps link already on the site** (footer, contact page, service areas page) so both properties reinforce each other.
6. Respond to real Google reviews from customers and, with their permission, add the same feedback in the Owner Dashboard → Testimonials.

### Backlink strategy (contextual, local, no spam)

- **Local directories & associations:** Ayodhya/Faizabad trade and transport associations, local chamber of commerce, transporter directories that allow free business listings — use consistent NAP and link to the most relevant service page (e.g. a house-shifting listing → `/house-shifting`).
- **Supplier & partner pages:** vehicle dealers, packers/movers you work with, local warehouses and markets — ask for a partner or “recommended transporter” mention.
- **Local media & community:** Ayodhya news portals, temple-town community sites, local event or festival pages — offer a short practical quote or guide (e.g. “Tips for shifting homes during festival season in Ayodhya”) with a link to `/house-shifting`.
- **Business profiles:** Justdial, IndiaMART, Sulekha, TradeIndia, Yellow Pages India, Bing Places, Apple Business Connect — complete profiles with the same NAP and website URL.
- **Content that earns links:** the house-shifting checklist, goods-packing tips and the “how to book a tempo in Ayodhya” process are genuinely useful; share them on WhatsApp status/business groups where permitted.
- **Social profiles:** create Facebook/Instagram/YouTube business profiles with the website link in the bio; publish short loading/delivery clips and link to the matching service page.
- **Avoid:** paid link farms, mass guest posts, comment spam, fake reviews, and duplicate “location pages” for places JTS does not actually serve.

---

## 10. Indexing & local SEO checklist

- [ ] Custom domain connected with HTTPS and `VITE_SITE_URL` set; redeployed
- [ ] `https://your-domain/sitemap.xml`, `/robots.txt`, `/llms.txt` load and use the final domain
- [ ] Search Console property verified; sitemap submitted; home + 4 service pages requested for indexing
- [ ] Bing Webmaster Tools verified; sitemap submitted
- [ ] Google Business Profile website field updated; NAP, hours and services match the site
- [ ] Owner Dashboard → Business info: hours, email and address confirmed
- [ ] Owner Dashboard → Service areas: only confirmed localities/routes published
- [ ] Owner Dashboard → Testimonials: genuine customer feedback added (with permission)
- [ ] Owner Dashboard → Gallery: real photos of JTS vehicles uploaded (replace representative images where possible)
- [ ] Owner password changed; Supabase public sign-ups disabled
- [ ] Optional: `VITE_GA4_ID` set; GA4 receiving page views
- [ ] Run Google Rich Results Test and Schema.org Validator on the live home and service pages (see §12)
- [ ] After 2–4 weeks: check Search Console queries, indexing and Core Web Vitals; add FAQs based on real customer questions
- [ ] Keep NAP identical everywhere (website, Google Business Profile, directories, WhatsApp Business profile)

---

## 11. Image pipeline

- `python3 scripts/build_images.py` reads photos from `assets-src/`, crops the JTS logo and JTS-branded mini truck from the supplied banner (removing banner lettering), and writes responsive **AVIF + WebP** sets to `public/images/` at widths 480/768/940 (or 640/960/1600 for the banner).
- `python3 scripts/make_og.py` renders the 1200×630 Open Graph image from `scripts/og-template.html` using Playwright and the self-hosted fonts.
- Pages use the `<Picture>` component (`<picture>` with AVIF → WebP → `<img>`, explicit `width`/`height`, `loading="lazy"` below the fold, `fetchpriority="high"` for the hero).
- Gallery images uploaded from the Owner Dashboard are stored in Supabase Storage (`site-media`) and served from there.

Stock photography is from Pexels (free licence): photographers Shantum Singh, Ketut Subiyanto, Tima Miroshnichenko, Suriyadip Das, Ansh Yati, AMITR MEENA, Ramesh Kambattan, Nelson Axigoth, Kampus Production. Replace with real JTS photos when available.

---

## 12. Testing report (22 December 2026)

**Tested on the live Vercel deployment** with `tests/e2e_check.py` (Playwright Chromium 151, desktop 1440×900 + mobile 390×844) — **77/77 checks passed**:

- **Routes & metadata:** all 10 indexable routes return 200 with unique titles, descriptions and canonicals, exactly one H1 matching the expected text, valid JSON-LD with the expected schema types, and no console errors. Unknown URLs return HTTP 404 with the custom noindex page; `/owner` is served with `noindex, nofollow`.
- **Static SEO files:** `sitemap.xml` (10 URLs, no `/owner`), `robots.txt`, `llms.txt`, `favicon.svg` and the 1200×630 JPEG OG image are served correctly.
- **Internal links:** 15 unique internal links across the site resolve with HTTP 200.
- **Live content:** home renders 5 gallery vehicles, the service area from the database, 8 FAQs (accordion toggles), the honest empty-testimonials state, `tel:` and `wa.me` links; the Google Maps iframe loads on demand; the desktop Services dropdown opens.
- **Enquiry form:** empty submit shows inline validation errors; a complete submission returns a reference (`JTS-0002`), shows “not confirmed yet”, generates a WhatsApp link to `wa.me/916306281618` containing every entered detail, and opens the WhatsApp popup. The enquiry appears in the owner dashboard, can be marked “Contacted” and was deleted afterwards.
- **API security:** unauthenticated `GET /api/enquiries`, `PUT /api/profile` and unpublished-testimonial requests return 401; invalid fields, honeypot submissions and too-fast submissions return 400.
- **Owner dashboard:** sign-in, all five sections, adding a testimonial (appears on the homepage immediately), deleting it, saving business hours (shown on the contact page immediately), resetting hours to “not published”, sign-out.
- **Accessibility:** axe-core 4.14 scan with WCAG 2.0/2.1/2.2 A + AA tags on `/`, `/contact`, `/house-shifting`, `/service-areas`, `/about`, `/terms-and-conditions` — **0 violations** after fixing WhatsApp-button contrast (now 5.4:1) and the logo link's accessible name.
- **Mobile:** no horizontal overflow on home, service page or contact page; sticky Call/WhatsApp/Enquire bar visible; mobile menu opens with all service links and navigates correctly.
- **Structured data:** every indexable page was validated through the Schema.org validator API — **0 errors, 0 warnings** on all 10 pages (LocalBusiness/Organization, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, Service, Offer, BreadcrumbList, ContactPoint, PostalAddress, Place, ImageObject).
- **Mobile performance probe** (`tests/perf_check.py`, CDP throttling: Slow 4G 1.6 Mbps / 150 ms latency + 4× CPU, Pixel 7 viewport, not a Lighthouse score):
  - `/` — FCP 824 ms, LCP 2148 ms, CLS 0.003, 14 requests, 461 KB (JS 143 KB, images 190 KB)
  - `/contact` — FCP 784 ms, LCP 2356 ms, CLS 0, 13 requests, 293 KB
  - `/house-shifting` — FCP 816 ms, LCP 2576 ms, CLS 0, 16 requests, 354 KB

**Not completed in this environment (please run manually):**

- **Google Rich Results Test** — the public tool returned “Something went wrong — log in and try again” from the test environment. Run https://search.google.com/test/rich-results on the live home and service pages after deployment. (No rich-result outcome is promised; the markup is valid LocalBusiness/Organization, WebSite, WebPage, Service and BreadcrumbList.)
- **Full Lighthouse audit** — the Lighthouse npm package could not be installed from the build environment's registry mirror. Run Lighthouse (mobile) in Chrome DevTools against the live URL; the throttled probe above is an indicator, not a Lighthouse score.
- **Real devices / browsers** — tested in Chromium only (desktop + mobile emulation); Safari/iOS and Firefox were not exercised.
- **Real WhatsApp delivery** — the generated `wa.me` link and popup were verified; the message was not actually sent to the business number.
- **Google Maps iframe content** — the iframe is created and pointed at Google Maps; the embedded map tiles were not visually verified from the test environment.
- **GA4, Search Console and Bing verification** — not configured (no IDs supplied); see §9.

---

## 13. Owner-supplied information still needed

1. **Business hours** (per day, plus any note such as festival closures) → Owner Dashboard → Business info.
2. **Email address** (optional) → Owner Dashboard → Business info.
3. **Confirmed service areas** — localities, nearby towns or outstation routes JTS actually serves → Owner Dashboard → Service areas.
4. **Genuine customer testimonials** (with permission) → Owner Dashboard → Testimonials.
5. **Real photos** of JTS vehicles, loading work and the team → Owner Dashboard → Gallery (recommended: landscape, ≥1200 px wide, under 4 MB).
6. **Confirmation of the address** as shown on the Google Maps listing (Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, Faizabad (Ayodhya), Uttar Pradesh 224001) and whether a landmark should be added.
7. **Custom domain** (if any) → set `VITE_SITE_URL` and redeploy.
8. **Owner password change** and disabling public sign-ups in Supabase Auth.
9. Optional: Google Analytics 4 ID, Search Console / Bing verification codes.
10. Optional decisions: whether to publish starting prices or a price-range note, packing/loading labour availability, and any service-specific terms (these must come from the owner — they are intentionally absent today).

---

## 14. Maintenance notes

- **Content edits:** business info, hours, service areas, gallery and testimonials are edited in the Owner Dashboard and appear on the live site immediately. FAQs live in the `faqs` table (edit in Supabase Table Editor; `src/config/faqs.js` is the seed/llms.txt source and can be updated to match).
- **Static SEO files** (`sitemap.xml`, `robots.txt`, `llms.txt`, JSON-LD in static shells) are regenerated on every build, so redeploy after changing the domain, hours policy or FAQ content to refresh them.
- **Adding a page:** add copy in `src/pages/`, a route in `src/App.tsx`, and an entry in `ROUTES` (`src/seo/meta.js`) + `ROUTE_ORDER` so metadata, JSON-LD, sitemap and llms.txt include it.
- **Legal pages:** the Privacy Policy and Terms & Conditions describe how this website actually works (enquiry storage, WhatsApp, optional GA4, no online payments, bookings confirmed only by JTS). Have them reviewed if the business changes its practices; they are not legal advice.
- **Security:** the service-role key is only used in `api/`; the browser only receives the anon key (used solely for owner sign-in). Enquiries are not readable through the public API. Keep Supabase sign-ups disabled and rotate the owner password.
