#!/usr/bin/env python3
"""Mobile performance probe (throttled) for the Jaiswal Tempo Service website.

Usage: python3 tests/perf_check.py --base https://your-site.vercel.app

Uses Chrome DevTools Protocol throttling (Slow 4G + 4x CPU) to approximate
Lighthouse's mobile conditions and reports FCP, LCP, CLS, TTFB and bytes.
This is a lightweight probe, not a substitute for a full Lighthouse audit.
"""
import argparse
from playwright.sync_api import sync_playwright

METRICS_JS = """
() => new Promise((resolve) => {
  const out = { lcp: 0, cls: 0, fcp: 0, ttfb: 0, dcl: 0, load: 0, resources: 0, transferKB: 0, jsKB: 0, imgKB: 0 };
  let lcp = 0, cls = 0;
  try {
    const paints = performance.getEntriesByType('paint');
    const fcp = paints.find(p => p.name === 'first-contentful-paint');
    if (fcp) out.fcp = Math.round(fcp.startTime);
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav) { out.ttfb = Math.round(nav.responseStart); out.dcl = Math.round(nav.domContentLoadedEventEnd); out.load = Math.round(nav.loadEventEnd); }
    new PerformanceObserver((l) => { for (const e of l.getEntries()) lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (!e.hadRecentInput) cls += e.value; } }).observe({ type: 'layout-shift', buffered: true });
  } catch (e) { out.error = String(e); }
  setTimeout(() => {
    out.lcp = Math.round(lcp);
    out.cls = Math.round(cls * 1000) / 1000;
    const res = performance.getEntriesByType('resource');
    out.resources = res.length;
    for (const r of res) {
      const kb = (r.transferSize || r.encodedBodySize || 0) / 1024;
      out.transferKB += kb;
      if (r.initiatorType === 'script' || r.name.endsWith('.js')) out.jsKB += kb;
      if (r.initiatorType === 'img' || /\\.(webp|avif|jpg|jpeg|png|svg)/.test(r.name)) out.imgKB += kb;
    }
    out.transferKB = Math.round(out.transferKB);
    out.jsKB = Math.round(out.jsKB);
    out.imgKB = Math.round(out.imgKB);
    resolve(out);
  }, 3500);
})
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='https://o3ir1l.vercel.app')
    args = ap.parse_args()
    base = args.base.rstrip('/')
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for path in ['/', '/contact', '/house-shifting']:
            ctx = browser.new_context(
                viewport={'width': 412, 'height': 823},
                device_scale_factor=2.625,
                is_mobile=True,
                has_touch=True,
                user_agent='Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',
            )
            page = ctx.new_page()
            cdp = ctx.new_cdp_session(page)
            cdp.send('Network.enable')
            cdp.send(
                'Network.emulateNetworkConditions',
                {
                    'offline': False,
                    'latency': 150,
                    'downloadThroughput': int(1.6 * 1024 * 1024 / 8),
                    'uploadThroughput': int(750 * 1024 / 8),
                },
            )
            cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
            page.goto(base + path, wait_until='load', timeout=90000)
            m = page.evaluate(METRICS_JS)
            print(
                f"{path:18s} FCP={m['fcp']}ms LCP={m['lcp']}ms CLS={m['cls']} TTFB={m['ttfb']}ms "
                f"DCL={m['dcl']}ms load={m['load']}ms requests={m['resources']} "
                f"transfer={m['transferKB']}KB (js {m['jsKB']}KB, img {m['imgKB']}KB)"
            )
            ctx.close()
        browser.close()


if __name__ == '__main__':
    main()
