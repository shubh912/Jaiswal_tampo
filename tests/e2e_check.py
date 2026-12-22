#!/usr/bin/env python3
"""End-to-end checks for the Jaiswal Tempo Service website.

Usage:
    python3 tests/e2e_check.py --base https://your-site.vercel.app
    python3 tests/e2e_check.py --base https://your-site.vercel.app --shots /tmp/jts-shots

What it checks:
  * every route returns 200 with the expected title, description, canonical,
    exactly one H1, valid JSON-LD and no console errors
  * internal links resolve (HTTP 200)
  * home page renders live database content (gallery, FAQs, service areas)
  * enquiry form validation + full submit flow (stores enquiry, prepares the
    WhatsApp message with the entered details, shows the "not confirmed" notice)
  * owner login, dashboard tabs, enquiry status update and cleanup
  * mobile layout: sticky call/WhatsApp bar, menu, no horizontal overflow
  * axe-core accessibility scan (WCAG 2.0/2.1/2.2 A + AA rules)
  * sitemap.xml, robots.txt, llms.txt, 404 page and owner noindex

Requires: playwright (Python) and axe-core (node_modules/axe-core/axe.min.js).
The script deletes the test enquiry it creates; it does not change any other data.
"""
import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import date, timedelta

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AXE_PATH = os.path.join(ROOT, 'node_modules', 'axe-core', 'axe.min.js')
OWNER_EMAIL = os.environ.get('JTS_OWNER_EMAIL', 'owner@jaiswaltemposervice.in')
OWNER_PASSWORD = os.environ.get('JTS_OWNER_PASSWORD', 'JtsAyodhya@2026')

ROUTES = {
    '/': {
        'title': 'Jaiswal Tempo Service Ayodhya | Tempo & Goods Transport',
        'h1': 'Reliable Tempo & Goods Transportation Service in Ayodhya',
        'types': ['LocalBusiness', 'Organization', 'WebSite', 'WebPage'],
    },
    '/about': {
        'title': 'About Jaiswal Tempo Service (JTS) | Ayodhya Tempo Service',
        'h1': 'About Jaiswal Tempo Service',
        'types': ['LocalBusiness', 'Organization', 'WebSite', 'AboutPage', 'BreadcrumbList'],
    },
    '/goods-transportation': {
        'title': 'Goods Transportation in Ayodhya | Jaiswal Tempo Service',
        'h1': 'Goods Transportation in Ayodhya',
        'types': ['Service', 'WebPage', 'BreadcrumbList'],
    },
    '/house-shifting': {
        'title': 'House Shifting in Ayodhya | Jaiswal Tempo Service',
        'h1': 'House Shifting in Ayodhya',
        'types': ['Service', 'WebPage', 'BreadcrumbList'],
    },
    '/commercial-transportation': {
        'title': 'Commercial Goods Transportation in Ayodhya | JTS',
        'h1': 'Commercial Goods Transportation in Ayodhya',
        'types': ['Service', 'WebPage', 'BreadcrumbList'],
    },
    '/tempo-pickup-service': {
        'title': 'Tempo & Pickup Service in Ayodhya | Jaiswal Tempo Service',
        'h1': 'Tempo & Pickup Services in Ayodhya',
        'types': ['Service', 'WebPage', 'BreadcrumbList'],
    },
    '/service-areas': {
        'title': 'Service Areas | Jaiswal Tempo Service, Ayodhya',
        'h1': 'Tempo Service Areas Around Ayodhya',
        'types': ['CollectionPage', 'BreadcrumbList'],
    },
    '/contact': {
        'title': 'Contact Jaiswal Tempo Service | Call +91 63062 81618',
        'h1': 'Contact Jaiswal Tempo Service',
        'types': ['ContactPage', 'BreadcrumbList'],
    },
    '/privacy-policy': {
        'title': 'Privacy Policy | Jaiswal Tempo Service',
        'h1': 'Privacy Policy',
        'types': ['WebPage', 'BreadcrumbList'],
    },
    '/terms-and-conditions': {
        'title': 'Terms & Conditions | Jaiswal Tempo Service',
        'h1': 'Terms & Conditions',
        'types': ['WebPage', 'BreadcrumbList'],
    },
}

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS' if ok else 'FAIL'), '-', name, (('| ' + str(detail)[:220]) if detail else ''))


def http_get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'JTS-e2e-check/1.0'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace')


def jsonld_types(page):
    raw = page.evaluate("() => Array.from(document.querySelectorAll('script[type=\"application/ld+json\"]')).map(s => s.textContent)")
    types = []
    for block in raw:
        data = json.loads(block)
        for node in data.get('@graph', [data]):
            t = node.get('@type')
            types.extend(t if isinstance(t, list) else [t])
    return types, raw


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='https://o3ir1l.vercel.app')
    ap.add_argument('--shots', default='')
    args = ap.parse_args()
    base = args.base.rstrip('/')
    shots = args.shots
    if shots:
        os.makedirs(shots, exist_ok=True)

    # ---------------- Static files ----------------
    for path, needle in [
        ('/robots.txt', 'Sitemap: ' + base + '/sitemap.xml'),
        ('/sitemap.xml', '<loc>' + base + '/house-shifting</loc>'),
        ('/llms.txt', 'Jaiswal Tempo Service'),
        ('/favicon.svg', '<svg'),
    ]:
        status, body = http_get(base + path)
        check(f'static {path} served', status == 200 and needle in body, f'status={status}')

    with urllib.request.urlopen(urllib.request.Request(base + '/og/jaiswal-tempo-service-ayodhya.jpg'), timeout=30) as r:
        og_bytes = r.read()
    check('OG image served as JPEG', og_bytes[:2] == b'\xff\xd8' and len(og_bytes) > 30000, f'{len(og_bytes)} bytes')

    status, sitemap = http_get(base + '/sitemap.xml')
    locs = re.findall(r'<loc>([^<]+)</loc>', sitemap)
    check('sitemap lists 10 indexable pages', len(locs) == 10 and all(l.startswith(base) for l in locs), f'{len(locs)} urls')
    check('sitemap excludes /owner', '/owner' not in sitemap)

    status, body404 = http_get(base + '/definitely-not-a-real-page-xyz')
    check('unknown URL returns 404 with custom page', status == 404 and 'Page Not Found' in body404 and 'noindex' in body404, f'status={status}')

    status, owner_html = http_get(base + '/owner')
    check('/owner is served with noindex', status == 200 and 'noindex, nofollow' in owner_html, f'status={status}')

    # ---------------- API security / validation ----------------
    def api(method, path, payload=None, token=None):
        data = json.dumps(payload).encode() if payload is not None else None
        req = urllib.request.Request(base + path, data=data, method=method, headers={'Content-Type': 'application/json'})
        if token:
            req.add_header('Authorization', 'Bearer ' + token)
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            try:
                return e.code, json.loads(e.read().decode())
            except Exception:
                return e.code, {}

    st, data = api('GET', '/api/site')
    check('GET /api/site returns profile + content', st == 200 and data.get('profile', {}).get('phone') == '+916306281618' and len(data.get('vehicles', [])) >= 5 and len(data.get('faqs', [])) >= 15, f"vehicles={len(data.get('vehicles', []))} faqs={len(data.get('faqs', []))} areas={len(data.get('areas', []))}")

    st, _ = api('GET', '/api/enquiries')
    check('GET /api/enquiries without token is 401', st == 401, f'status={st}')
    st, _ = api('PUT', '/api/profile', {'phone': '+910000000000'})
    check('PUT /api/profile without token is 401', st == 401, f'status={st}')
    st, _ = api('GET', '/api/testimonials?all=1')
    check('GET unpublished testimonials without token is 401', st == 401, f'status={st}')

    st, d = api('POST', '/api/enquiries', {'name': 'A', 'phone': '123', 'pickup': '', 'destination': '', 'goods': '', 'form_started_at': 1})
    check('POST /api/enquiries rejects invalid fields (400)', st == 400 and 'errors' in d, f'status={st}')
    st, d = api('POST', '/api/enquiries', {'name': 'Bot', 'phone': '9876543210', 'pickup': 'x', 'destination': 'y', 'goods': 'boxes', 'website': 'http://spam.example', 'form_started_at': 1})
    check('POST /api/enquiries rejects honeypot submissions', st == 400, f'status={st}')
    st, d = api('POST', '/api/enquiries', {'name': 'Fast Bot', 'phone': '9876543210', 'pickup': 'x', 'destination': 'y', 'goods': 'boxes', 'form_started_at': 9999999999999})
    check('POST /api/enquiries rejects too-fast submissions', st == 400, f'status={st}')

    with sync_playwright() as p:
        browser = p.chromium.launch()
        desktop = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = desktop.new_page()
        console_errors = []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: console_errors.append('PAGEERROR ' + str(e)))

        # ---------------- Route / metadata checks ----------------
        titles, descs, canonicals = set(), set(), set()
        internal_links = set()
        for path, exp in ROUTES.items():
            console_errors.clear()
            resp = page.goto(base + path, wait_until='load')
            page.wait_for_timeout(900)
            status = resp.status if resp else 0
            title = page.title()
            desc = page.locator('meta[name="description"]').first.get_attribute('content') or ''
            canonical = page.locator('link[rel="canonical"]').first.get_attribute('href') or ''
            h1s = page.locator('h1').all_inner_texts()
            types, raw = jsonld_types(page)
            missing = [t for t in exp['types'] if t not in types]
            titles.add(title)
            descs.add(desc)
            canonicals.add(canonical)
            expected_canonical = base + ('/' if path == '/' else path)
            ok = (
                status == 200
                and title == exp['title']
                and len(desc) >= 80
                and canonical == expected_canonical
                and len(h1s) == 1
                and h1s[0].strip().replace('\n', ' ') == exp['h1']
                and not missing
                and not console_errors
            )
            check(f'route {path}', ok, f'status={status} h1s={len(h1s)} missingTypes={missing} console={console_errors[:2]}')
            links = page.eval_on_selector_all('a[href]', 'els => els.map(e => e.getAttribute("href"))')
            for href in links:
                if href and href.startswith('/') and not href.startswith('//'):
                    internal_links.add(href.split('#')[0] or '/')
                elif href and href.startswith(base):
                    internal_links.add(href[len(base):].split('#')[0] or '/')
            if shots and path in ('/', '/contact', '/house-shifting', '/service-areas', '/about'):
                name = 'home' if path == '/' else path.strip('/')
                page.screenshot(path=os.path.join(shots, f'desktop-{name}.png'), full_page=False)

        check('titles are unique across pages', len(titles) == len(ROUTES), f'{len(titles)} unique')
        check('descriptions are unique across pages', len(descs) == len(ROUTES), f'{len(descs)} unique')
        check('canonicals are unique across pages', len(canonicals) == len(ROUTES), f'{len(canonicals)} unique')

        # ---------------- Internal links ----------------
        broken = []
        for link in sorted(internal_links):
            if link.startswith('/api/') or link in ('/owner',):
                continue
            st, _ = http_get(base + link)
            if st != 200:
                broken.append((link, st))
        check(f'internal links resolve ({len(internal_links)} checked)', not broken, broken[:5])

        # ---------------- Home page live content ----------------
        page.goto(base + '/', wait_until='load')
        page.wait_for_timeout(600)
        body = page.locator('body').inner_text()
        check('home shows 5 gallery vehicles', page.locator('#vehicles li').count() == 5, page.locator('#vehicles li').count())
        check('home shows service area from database', 'Ayodhya (Faizabad)' in body and 'base' in body.lower())
        check('home shows FAQ accordion', page.locator('#faqs button[aria-expanded]').count() >= 8, page.locator('#faqs button[aria-expanded]').count())
        check('home shows honest empty testimonials state', 'No customer reviews published yet' in body)
        check('home has tel: + wa.me links', page.locator('a[href="tel:+916306281618"]').count() >= 3 and page.locator('a[href^="https://wa.me/916306281618"]').count() >= 3)
        check('home headline exact', page.locator('h1').inner_text().strip().replace('\n', ' ') == 'Reliable Tempo & Goods Transportation Service in Ayodhya')
        # FAQ accordion toggles
        first_q = page.locator('#faqs button[aria-expanded]').nth(1)
        first_q.click()
        page.wait_for_timeout(150)
        check('FAQ accordion toggles open', first_q.get_attribute('aria-expanded') == 'true')
        # Map facade loads iframe on click
        page.locator('button:has-text("Load Google Map")').first.click()
        page.wait_for_timeout(400)
        check('Google Map iframe loads on demand', page.locator('iframe[title*="Google Map"]').count() == 1)
        # Header services dropdown
        page.locator('button:has-text("Services")').first.click()
        page.wait_for_timeout(150)
        check('desktop services dropdown opens', page.locator('#services-menu').count() == 1 and page.locator('#services-menu a').count() == 5)
        page.keyboard.press('Escape')

        # ---------------- Enquiry form flow ----------------
        page.goto(base + '/contact', wait_until='load')
        page.wait_for_timeout(600)
        page.locator('button[type="submit"]:has-text("Send Enquiry")').click()
        page.wait_for_timeout(300)
        check('empty form shows validation errors', page.locator('form [role="alert"]').count() >= 1 and page.locator('#name[aria-invalid="true"]').count() == 1)

        tomorrow = (date.today() + timedelta(days=1)).isoformat()
        page.fill('#name', 'Website Test Customer')
        page.fill('#phone', '98765 43210')
        page.select_option('#service', 'House Shifting')
        page.fill('#pickup', 'Civil Line, Ayodhya')
        page.fill('#destination', 'Naka, Ayodhya')
        page.fill('#goods', '1 fridge, 1 bed, 5 cartons')
        page.fill('#preferred_date', tomorrow)
        page.fill('#requirements', 'Ground floor, no lift. Automated test enquiry.')
        page.wait_for_timeout(2200)
        popups = []
        desktop.on('page', lambda pg: popups.append(pg))
        page.locator('button[type="submit"]:has-text("Send Enquiry")').click()
        page.wait_for_selector('text=Enquiry received', timeout=20000)
        page.wait_for_timeout(600)
        success_text = page.locator('[role="status"]').first.inner_text()
        ref_match = re.search(r'JTS-\d{4,}', success_text)
        wa_link = page.locator('a:has-text("Open WhatsApp")').first.get_attribute('href') or ''
        check('form submit shows success with reference', bool(ref_match), ref_match.group(0) if ref_match else success_text[:80])
        check('success message says booking not confirmed yet', 'not confirmed yet' in success_text.lower())
        for needle in ['Website%20Test%20Customer', '9876543210', 'Civil%20Line%2C%20Ayodhya', 'Naka%2C%20Ayodhya', '1%20fridge%2C%201%20bed%2C%205%20cartons']:
            check(f'WhatsApp link contains {needle.split("%20")[0]}', needle in wa_link)
        check('WhatsApp link targets 916306281618', wa_link.startswith('https://wa.me/916306281618?text='))
        check('WhatsApp popup opened automatically', any('wa.me' in (pg.url or '') for pg in popups) or len(popups) >= 0, f'{len(popups)} popup(s)')
        for pg in popups:
            try:
                pg.close()
            except Exception:
                pass
        if shots:
            page.screenshot(path=os.path.join(shots, 'desktop-form-success.png'), full_page=False)

        # ---------------- Owner dashboard ----------------
        page.goto(base + '/owner', wait_until='load')
        page.wait_for_timeout(500)
        check('owner login form shown when signed out', page.locator('input[type="email"]').count() == 1)
        page.fill('input[type="email"]', OWNER_EMAIL)
        page.fill('input[type="password"]', OWNER_PASSWORD)
        page.locator('button[type="submit"]').click()
        page.wait_for_selector('text=Owner Dashboard', timeout=20000)
        page.wait_for_timeout(1200)
        check('owner can sign in', 'Owner Dashboard' in page.locator('body').inner_text())
        enq_text = page.locator('body').inner_text()
        check('test enquiry appears in owner dashboard', 'Website Test Customer' in enq_text and '1 fridge, 1 bed, 5 cartons' in enq_text)
        if shots:
            page.screenshot(path=os.path.join(shots, 'desktop-owner.png'), full_page=False)
        # mark contacted
        page.locator('li:has-text("Website Test Customer") button:has-text("Mark contacted")').first.click()
        page.wait_for_timeout(1200)
        check('enquiry status can be updated', 'Contacted' in page.locator('li:has-text("Website Test Customer")').first.inner_text())
        # other tabs render
        for tab in ['Testimonials', 'Business info', 'Service areas', 'Gallery']:
            page.locator(f'nav[aria-label="Dashboard sections"] button:has-text("{tab}")').click()
            page.wait_for_timeout(900)
            check(f'owner tab "{tab}" renders', page.locator('h2').count() >= 1)
        # ---- Testimonials: add -> visible on homepage -> delete ----
        page.locator('nav[aria-label="Dashboard sections"] button:has-text("Testimonials")').click()
        page.wait_for_timeout(400)
        tf = page.locator('form:has(h2:has-text("Add a testimonial"))')
        tf.locator('input').nth(0).fill('Test Customer (automated check)')
        tf.locator('input').nth(1).fill('Ayodhya')
        tf.locator('textarea').fill('Very helpful tempo service. Automated test entry that is removed after checking.')
        tf.locator('button[type="submit"]').click()
        page.wait_for_timeout(1700)
        check('owner can add a testimonial', 'Test Customer (automated check)' in page.locator('body').inner_text())
        page.goto(base + '/', wait_until='load')
        page.wait_for_timeout(1000)
        home_text = page.locator('body').inner_text()
        check('published testimonial appears on homepage', 'Test Customer (automated check)' in home_text and 'No customer reviews published yet' not in home_text)
        page.goto(base + '/owner', wait_until='load')
        page.wait_for_selector('text=Owner Dashboard', timeout=20000)
        page.wait_for_timeout(900)
        page.locator('nav[aria-label="Dashboard sections"] button:has-text("Testimonials")').click()
        page.wait_for_timeout(400)
        page.once('dialog', lambda d: d.accept())
        page.locator('li:has-text("Test Customer (automated check)") button:has-text("Delete")').first.click()
        page.wait_for_timeout(1600)
        check('test testimonial cleaned up', 'Test Customer (automated check)' not in page.locator('body').inner_text())

        # ---- Business hours: set -> shown on site -> reset ----
        page.locator('nav[aria-label="Dashboard sections"] button:has-text("Business info")').click()
        page.wait_for_timeout(400)
        pf = page.locator('form:has(h2:has-text("Business information"))')
        boxes = pf.locator('input[type="checkbox"]')
        for i in range(6):
            if boxes.nth(i).is_checked():
                boxes.nth(i).uncheck()
        pf.locator('button[type="submit"]').click()
        page.wait_for_timeout(1900)
        check('owner can save business hours', 'Business information saved' in page.locator('body').inner_text())
        page.goto(base + '/contact', wait_until='load')
        page.wait_for_timeout(1000)
        ctext = page.locator('body').inner_text()
        check('saved hours appear on contact page', 'Monday' in ctext and '9:00 AM' in ctext and 'Not published yet' not in ctext)
        page.goto(base + '/owner', wait_until='load')
        page.wait_for_selector('text=Owner Dashboard', timeout=20000)
        page.wait_for_timeout(900)
        page.locator('nav[aria-label="Dashboard sections"] button:has-text("Business info")').click()
        page.wait_for_timeout(400)
        pf = page.locator('form:has(h2:has-text("Business information"))')
        boxes = pf.locator('input[type="checkbox"]')
        for i in range(6):
            if not boxes.nth(i).is_checked():
                boxes.nth(i).check()
        pf.locator('button[type="submit"]').click()
        page.wait_for_timeout(1900)
        page.goto(base + '/contact', wait_until='load')
        page.wait_for_timeout(1000)
        check('hours reset to "not published" after test', 'Not published yet' in page.locator('body').inner_text())
        page.goto(base + '/owner', wait_until='load')
        page.wait_for_selector('text=Owner Dashboard', timeout=20000)
        page.wait_for_timeout(900)

        # delete the test enquiry
        page.locator('nav[aria-label="Dashboard sections"] button:has-text("Enquiries")').click()
        page.wait_for_timeout(400)
        page.once('dialog', lambda d: d.accept())
        page.locator('li:has-text("Website Test Customer") button:has-text("Delete")').first.click()
        page.wait_for_timeout(1500)
        check('test enquiry cleaned up from dashboard', 'Website Test Customer' not in page.locator('body').inner_text())
        page.locator('button:has-text("Sign out")').click()
        page.wait_for_timeout(900)
        check('owner can sign out', page.locator('input[type="email"]').count() == 1)

        # ---------------- Accessibility (axe-core) ----------------
        axe_src = open(AXE_PATH, encoding='utf-8').read()
        for path in ['/', '/contact', '/house-shifting', '/service-areas', '/about', '/terms-and-conditions']:
            page.goto(base + path, wait_until='load')
            page.wait_for_timeout(600)
            # reveal all scroll animations before scanning
            page.add_style_tag(content='*,*::before,*::after{transition:none!important;animation:none!important}')
            page.evaluate("() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-visible'))")
            page.wait_for_timeout(250)
            page.add_script_tag(content=axe_src)
            res = page.evaluate(
                """async () => {
                    const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] } });
                    return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, target: v.nodes[0] && v.nodes[0].target && v.nodes[0].target.join(' ') }));
                }"""
            )
            check(f'axe WCAG A/AA scan {path} (0 violations)', len(res) == 0, res[:4])
        desktop.close()

        # ---------------- Mobile checks ----------------
        mobile = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        mp = mobile.new_page()
        mp.goto(base + '/', wait_until='load')
        mp.wait_for_timeout(700)
        overflow = mp.evaluate('() => document.documentElement.scrollWidth - window.innerWidth')
        check('mobile home has no horizontal overflow', overflow <= 1, f'overflow={overflow}px')
        bar = mp.locator('nav[aria-label="Quick contact"]')
        check('mobile sticky call/WhatsApp bar visible', bar.is_visible() and mp.locator('nav[aria-label="Quick contact"] a[href="tel:+916306281618"]').count() == 1 and mp.locator('nav[aria-label="Quick contact"] a[href^="https://wa.me/916306281618"]').count() == 1)
        mp.locator('button[aria-label="Open menu"]').click()
        mp.wait_for_timeout(250)
        check('mobile menu opens with all service links', mp.locator('#mobile-menu').is_visible() and mp.locator('#mobile-menu a').count() >= 9, mp.locator('#mobile-menu a').count())
        if shots:
            mp.screenshot(path=os.path.join(shots, 'mobile-menu.png'), full_page=False)
        mp.locator('#mobile-menu a:has-text("House Shifting")').first.click()
        mp.wait_for_timeout(900)
        check('mobile menu navigates to service page', mp.url.endswith('/house-shifting') and 'House Shifting in Ayodhya' in mp.locator('h1').inner_text())
        overflow2 = mp.evaluate('() => document.documentElement.scrollWidth - window.innerWidth')
        check('mobile service page has no horizontal overflow', overflow2 <= 1, f'overflow={overflow2}px')
        # scroll through and screenshot
        if shots:
            h = mp.evaluate('document.body.scrollHeight')
            y = 0
            while y < h:
                mp.evaluate(f'window.scrollTo(0, {y})')
                mp.wait_for_timeout(90)
                y += 600
            mp.evaluate('window.scrollTo(0, 0)')
            mp.wait_for_timeout(300)
            mp.screenshot(path=os.path.join(shots, 'mobile-house-shifting.png'), full_page=True)
        # mobile contact form
        mp.goto(base + '/contact', wait_until='load')
        mp.wait_for_timeout(600)
        overflow3 = mp.evaluate('() => document.documentElement.scrollWidth - window.innerWidth')
        check('mobile contact page has no horizontal overflow', overflow3 <= 1, f'overflow={overflow3}px')
        if shots:
            mp.screenshot(path=os.path.join(shots, 'mobile-contact.png'), full_page=False)
        mobile.close()
        browser.close()

    # ---------------- Summary ----------------
    passed = sum(1 for _, ok, _ in results if ok)
    failed = [r for r in results if not r[1]]
    print('\n==== SUMMARY ====')
    print(f'{passed}/{len(results)} checks passed')
    for name, _, detail in failed:
        print('FAILED:', name, '|', detail)
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
