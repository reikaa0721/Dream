from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(1440,900),(390,844)]:
  p=b.new_page(viewport=dict(width=w,height=h))
  p.on('pageerror',lambda e:print(e))
  for n in range(13 if os.path.exists('works.js') else 1):
   p.goto('http://localhost:8000/'+('%02d/'%n if n else ''))
   p.evaluate('document.fonts.ready')
   p.screenshot(path=f'shots/{w}-{n:02}.jpg',full_page=True)
   p.locator('[onclick*="showModal"]').click()
   assert p.locator('dialog').is_visible()
   p.keyboard.press('Escape')
   if not n:
    p.click('#music');assert 'ON' in p.inner_text('#music')
    continue
   x,y=w*.5,h*.5
   if n in [1,4,6,7,8,11]:
    r=p.locator('main .key').first.bounding_box()
    x,y=r['x']+r['width']/2,r['y']+r['height']/2
   p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+(0 if n in (6,9,11) else 70),y+(0 if n in (6,9,11) else 50),steps=4);p.wait_for_timeout(160);p.mouse.up()
   p.wait_for_timeout(270 if n!=9 else 1250)
   p.screenshot(path=f'shots/after{w}-{n:02}.jpg')
   assert p.evaluate("document.body.dataset.active")=="yes"
   print(w,n,p.evaluate('document.body.dataset.active'))
