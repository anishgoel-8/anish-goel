# Writes each work-*.html page's rendered case study into its <main>, so search engines and link previews see the text without JavaScript.
# case.js still renders the page on load. Rerun after changing case.js, cases.js, pages.js or work.js.
import asyncio,glob,os,re
from playwright.async_api import async_playwright
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))  # needs the site served at localhost:8766
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for f in sorted(glob.glob('work-*.html')):
      s=open(f,encoding='utf-8').read()
      if '<main id="main">' not in s: print('skip',f); continue
      s=re.sub(r'<main id="main">.*?</main>','<main id="main"></main>',s,count=1,flags=re.S)
      pg=await b.new_page(viewport={"width":1440,"height":900})
      await pg.route("**/*", lambda r: r.abort() if r.request.resource_type in ("image","media","font") else r.continue_())
      await pg.goto("http://localhost:8766/"+f); await pg.wait_for_timeout(500)
      html,world=await pg.evaluate("[document.getElementById('main').innerHTML, document.documentElement.getAttribute('data-world')]")
      await pg.close()
      html=html.strip()
      s=s.replace('<main id="main"></main>','<main id="main">'+html+'</main>',1)
      if world and 'data-world=' not in s[:300]: s=re.sub(r'<html([^>]*)>',lambda m:'<html'+m.group(1)+f' data-world="{world}">',s,count=1)
      open(f,'w',encoding='utf-8').write(s); print(f,world,len(html))
    await b.close()
asyncio.run(main())
