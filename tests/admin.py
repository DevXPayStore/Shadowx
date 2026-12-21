import os, secrets, shutil, subprocess, tempfile, time
from pathlib import Path
from playwright.sync_api import sync_playwright

url = 'http://127.0.0.1:13101'
with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
    key = secrets.token_hex(32)
    Path(folder, 'admin.key').write_text(key)
    proc = subprocess.Popen(['node', 'tests/local.mjs'], env=dict(os.environ, DATA_DIR=folder, BIND='127.0.0.1', PORT='13100'))
    try:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        context = browser.new_context(viewport={'width':390,'height':840})
        page = context.new_page()
        errors = []
        page.on('pageerror',lambda err: errors.append(err))
        page.set_default_timeout(5000)
        page.goto(url+'/admin/')
        page.wait_for_function("document.querySelector('#message').textContent.includes('أدخل')")
        for value, message in [('ibp_example','هذا رمز المنفذ'), ('123','المفتاح غير مكتمل'), ('f'*64,'رُفض المفتاح')]:
            page.fill('#key',value)
            page.click('#login button')
            page.get_by_text(message,exact=False).wait_for()
        def drop_cookie(route):
            response = pw.request.new_context().post(route.request.url, headers=route.request.headers, data=route.request.post_data)
            headers = {k:v for k,v in response.headers.items() if k.lower()!='set-cookie'}
            route.fulfill(status=response.status,headers=headers,body=response.body())
        page.route('**/api/bridge',drop_cookie,times=1)
        page.fill('#key',key)
        page.click('#login button')
        page.wait_for_function("document.querySelector('#message').textContent.includes('لم تثبت')")
        page.reload()
        page.wait_for_function("document.querySelector('#message').textContent.includes('أدخل')")
        page.fill('#key',' \u200f'+key[:32]+' '+key[32:]+' ')
        page.click('#login button')
        page.wait_for_selector('#stats strong')
        second = browser.contexts[0].new_page()
        second.goto(url+'/admin/')
        second.click('#edit')
        second.wait_for_selector('summary')
        page.click('#edit')
        page.click('summary >> nth=0')
        page.fill('[name="hero.titlePrefix"]','اختبار الإدارة')
        page.click('#editor button')
        page.get_by_text('حُفظت التعديلات',exact=False).wait_for()
        assert page.evaluate('document.body.scrollWidth===innerWidth')
        second.click('#editor button')
        second.get_by_text('تغير المحتوى',exact=False).wait_for()
        second.close()
        page.goto(url)
        page.locator('h1').filter(has_text='اختبار الإدارة').wait_for()
        page.click('header button.bg-gradient-to-l')
        page.fill('#telegram-handle-input','@example')
        page.click('form button[type=submit]')
        page.get_by_text('إرسال مباشر إلى فريق ShadowX').click()
        page.get_by_text('استلمنا طلبك',exact=False).wait_for()
        page.goto(url+'/admin/')
        page.locator('article').filter(has_text='@example').wait_for()
        page.select_option('article select','done')
        page.wait_for_function("document.querySelectorAll('#stats strong')[2].textContent==='1'")
        page.on('dialog',lambda dialog: dialog.accept())
        page.click('article button')
        page.get_by_text('لا توجد طلبات',exact=False).wait_for()
        page.click('#exit')
        page.get_by_text('تم تسجيل الخروج.').wait_for()
        assert page.evaluate("fetch('/api/bridge',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'dashboard'})}).then(r=>r.status)") == 401
        assert not errors, errors
        print('Admin and public workflow OK')
    finally:
        proc.terminate()
        proc.wait()
