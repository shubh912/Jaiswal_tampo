"""Render the 1200x630 Open Graph / social share image.

Usage: python3 scripts/make_og.py
Requires Playwright (Chromium) and serves the workspace over a temporary local
HTTP server so the self-hosted fonts and images load correctly.
"""
import functools
import http.server
import socketserver
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'og' / 'jaiswal-tempo-service-ayodhya.jpg'
OUT.parent.mkdir(parents=True, exist_ok=True)

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
handler = functools.partial(Quiet, directory=str(ROOT))
httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
port = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
    page.goto(f'http://127.0.0.1:{port}/scripts/og-template.html', wait_until='networkidle')
    page.evaluate('document.fonts.ready')
    page.wait_for_timeout(400)
    page.screenshot(path=str(OUT), type='jpeg', quality=88)
    browser.close()
httpd.shutdown()
print('Wrote', OUT, OUT.stat().st_size // 1024, 'KB')
