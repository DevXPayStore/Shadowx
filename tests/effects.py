from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
import shutil
server = ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('chromium'))
    for w in [390, 1440]:
        a = b.new_page(viewport=dict(width=w, height=880), has_touch=True, color_scheme='dark')
        errors = []
        a.on('pageerror', lambda err: errors.append(err))
        a.add_init_script("sessionStorage.setItem('shadowx-intro-seen','1')")
        a.route('**/api/bridge', lambda route: route.fulfill(json={'values': {}, 'appearance': {'style': {'palette': 'coral', 'button': 'square', 'effect': 'float'}}}))
        a.goto(f'http://127.0.0.1:{server.server_port}')
        a.wait_for_selector('html[data-palette=coral] .actions button')
        a.wait_for_timeout(1050)
        for theme in ['light', 'dark']:
            a.emulate_media(color_scheme=theme)
            colors = set()
            for palette in ['violet', 'mint', 'coral', 'ocean', 'cyan', 'rose', 'gold', 'slate']:
                a.evaluate('name=>document.documentElement.dataset.palette=name', palette)
                colors.add(a.locator('.intro-copy h1 span').evaluate('el=>getComputedStyle(el).backgroundImage'))
            assert len(colors) == 8, colors
        btn = a.locator('.actions button')
        assert btn.evaluate('el=>getComputedStyle(el).animationName') == 'float-depth'
        card = a.locator('.metrics .shadowx-card').first
        for effect in ['tilt', 'press']:
            a.evaluate('effect=>document.documentElement.dataset.effect=effect', effect)
            card.tap()
            a.wait_for_timeout(115)
            v = card.evaluate('el=>getComputedStyle(el).transform')
            assert v.startswith('matrix3d'), (effect, v)
            a.wait_for_timeout(800)
        a.evaluate("document.documentElement.dataset.effect='tilt'")
        card.hover(position={'x': 15, 'y': 30})
        a.wait_for_timeout(125)
        assert card.evaluate("el=>getComputedStyle(el).transform.startsWith('matrix3d')")
        a.emulate_media(reduced_motion='reduce')
        a.wait_for_timeout(250)
        assert not card.evaluate("el=>getComputedStyle(el).transform.startsWith('matrix3d')")
        assert not errors, errors
        print(w, 'OK')
        a.close()
