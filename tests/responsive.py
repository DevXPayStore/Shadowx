from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import shutil
from threading import Thread
server = ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('chromium'))
    for width in [390, 1440, 320, 640, 768, 1024, 1280]:
        a = b.new_page(viewport=dict(width=width, height=740), color_scheme='light', reduced_motion='reduce')
        a.set_default_timeout(4000)
        errors = []
        a.on('pageerror', lambda error: errors.append(error))
        a.route('https://**', lambda r: r.abort())
        a.goto(f'http://127.0.0.1:{server.server_port}', timeout=20000)
        a.locator('h1').wait_for()
        a.evaluate('document.fonts.ready')
        assert a.evaluate("document.fonts.check('800 32px Cairo','مرحبا')")
        print(width, flush=True)
        for theme in ['light', 'dark']:
            assert a.evaluate('document.body.scrollWidth===innerWidth')
            a.evaluate("document.fonts.ready")
            assert a.evaluate("""() => {
                const buttons = [...document.querySelectorAll('header > div:first-child button, .actions > *')].filter(el=>el.offsetWidth)
                const actions = [...document.querySelector('.actions').children]
                const fits = buttons.every(el => el.clientWidth >= el.scrollWidth - 1 &&
                    el.clientHeight >= el.scrollHeight - 1 && el.offsetHeight >= 44)
                return fits && actions[0].offsetHeight === actions[1].offsetHeight &&
                  (innerWidth < 640 || actions.every(el=>Math.abs(el.offsetTop-actions[0].offsetTop)<=1))
            }"""), width
            a.locator('header button.bg-gradient-to-l').first.click()
            dialog = a.locator('[role=dialog]>div')
            dialog.wait_for()
            assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            if theme == 'light':
                a.locator('#store-name-input').fill('تجربة')
                a.locator('#telegram-handle-input').fill('@test_user')
                a.locator('form button[type=submit]').click()
                a.locator('[role=dialog] a[href*="wa.me/"][href*="text="]').wait_for()
            a.keyboard.press('Escape')
            dialog.wait_for(state='detached')
            a.locator('.appearance').click()
            if theme == 'light':
                a.reload(timeout=20000)
                assert a.locator('html.dark').count()
        a.locator('#faq button').last.click()
        assert a.locator('#faq button').last.get_attribute('aria-expanded') == 'true'
        assert not errors, errors
        a.close()
