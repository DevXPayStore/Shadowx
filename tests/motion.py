from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import shutil
from threading import Thread
server = ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('chromium'))
    for width, mode in [(390, 'dark'), (1440, 'light')]:
        page = b.new_page(viewport=dict(width=width, height=840), color_scheme=mode)
        errors = []
        page.on('pageerror', lambda error: errors.append(error))
        page.set_default_timeout(4000)
        url = f'http://127.0.0.1:{server.server_port}/'
        page.goto(url)
        opening = page.locator('.site-opening')
        opening.wait_for()
        page.wait_for_timeout(460)
        assert page.locator('h1').count() == 1
        assert page.locator('.floating-shape').count() == 6
        opening.wait_for(state='detached')
        shape = page.locator('.floating-shape svg').first
        rotation = shape.evaluate('el => getComputedStyle(el).transform')
        page.wait_for_function('r => getComputedStyle(document.querySelector(".floating-shape svg")).transform !== r', arg=rotation)
        page.reload()
        page.wait_for_selector('h1')
        assert not opening.count()
        for expected_dark in [mode == 'light', mode == 'dark']:
            page.click('.appearance')
            opening.wait_for()
            assert page.evaluate("document.documentElement.classList.contains('dark')") == expected_dark
            page.wait_for_timeout(420)
            assert page.locator('.opening-mark img').is_visible()
            opening.click()
            opening.wait_for(state='detached')
        page.emulate_media(reduced_motion='reduce')
        page.locator('.geometry').wait_for(state='detached')
        page.click('.appearance')
        assert not opening.count()
        page.evaluate("sessionStorage.clear()")
        page.reload()
        page.wait_for_selector('h1')
        assert not opening.count()
        page.emulate_media(reduced_motion='no-preference')
        page.reload()
        opening.wait_for()
        page.keyboard.press('Escape')
        opening.wait_for(state='detached', timeout=500)
        assert not errors, errors
        print(width,mode,'OK')
        page.close()
