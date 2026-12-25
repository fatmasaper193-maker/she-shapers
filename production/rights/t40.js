const { chromium } = require('/opt/node-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [w, lang] of [[1360, 'ar'], [390, 'ar'], [1360, 'en'], [390, 'en']]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 } });
    await c.addInitScript(l => { try { localStorage.setItem('he-lang', l); } catch (e) {} }, lang);
    const p = await c.newPage();
    p.on('console', m => { if (m.type() === 'error') errs.push(`${w}${lang}: ${m.text()}`); });
    p.on('pageerror', e => errs.push(`${w}${lang}: ${e.message}`));
    await p.goto('http://localhost:8123/rights.html', { waitUntil: 'networkidle' });
    await p.waitForTimeout(400);
    const r = await p.evaluate(() => ({
      dir: document.documentElement.dir,
      over: document.documentElement.scrollWidth - innerWidth,
      sits: document.querySelectorAll('.rt-sit').length,
      h1: document.querySelector('h1').textContent,
      basics: !!document.getElementById('basics'),
      qe: !!document.getElementById('quickExit'), help: !!document.getElementById('helpFab'),
      tels: [...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href')).join(','),
    }));
    console.log(w, lang, JSON.stringify(r));
    await p.screenshot({ path: `/tmp/s40-${w}-${lang}.png`, fullPage: true });
    await c.close();
  }
  // home rights card + footer link
  const c = await b.newContext({ viewport: { width: 1360, height: 900 } });
  const p = await c.newPage();
  await p.goto('http://localhost:8123/index.html', { waitUntil: 'networkidle' });
  console.log('home rights links:', await p.$$eval('a[href="rights.html"]', a => a.length));
  await p.goto('http://localhost:8123/rights.html#basics', { waitUntil: 'networkidle' });
  await p.waitForTimeout(300);
  console.log('basics top:', await p.evaluate(() => Math.round(document.getElementById('basics').getBoundingClientRect().top)));
  console.log('ERRORS', errs.length ? errs.join('\n') : 'none');
  await b.close();
})();
