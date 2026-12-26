const { chromium } = require('/opt/node-tools/node_modules/playwright');
const B = 'http://localhost:8123/';
(async () => {
  const b = await chromium.launch();
  const errs = []; let pass = 0, fail = 0;
  const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
  const ctx = async (w, lang = 'ar') => {
    const c = await b.newContext({ viewport: { width: w, height: 800 }, hasTouch: w < 500 });
    await c.addInitScript(l => { try { localStorage.setItem('he-lang', l); } catch (e) {} }, lang);
    const p = await c.newPage();
    p.on('console', m => { if (m.type() === 'error') errs.push(`${w}${lang} ${p.url()}: ${m.text()}`); });
    p.on('pageerror', e => errs.push(`${w}${lang} ${p.url()}: ${e.message}`));
    return [c, p];
  };
  for (const lang of ['ar', 'en']) {
    // events mobile
    let [c, p] = await ctx(390, lang);
    await p.goto(B + 'events.html#list', { waitUntil: 'networkidle' });
    ok(await p.isVisible('.pg-fbtn'), 'filter btn visible mobile ' + lang);
    ok(!(await p.isVisible('#eDate')), 'date filters hidden until sheet ' + lang);
    await p.screenshot({ path: `/tmp/s42-ev-390-${lang}.png` });
    await p.fill('#eQ', lang === 'ar' ? 'zzzz' : 'zzzz'); await p.waitForTimeout(250);
    ok((await p.textContent('#eList')).length > 0 && await p.isVisible('.pg-empty'), 'search filters to empty ' + lang);
    await p.fill('#eQ', ''); await p.waitForTimeout(250);
    await p.click('.pg-fbtn'); await p.waitForTimeout(400);
    ok(await p.isVisible('#eDate'), 'sheet shows date filters ' + lang);
    await p.click('#eMode button[data-v="online"]'); await p.waitForTimeout(100);
    await p.screenshot({ path: `/tmp/s42-evsheet-390-${lang}.png` });
    await p.click('.pg-fs-foot .btn:not(.btn--ghost)'); await p.waitForTimeout(400);
    ok(!(await p.isVisible('#eDate')), 'sheet closes ' + lang);
    ok(await p.isVisible('.pg-fbadge'), 'badge shows count ' + lang);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(over <= 0, 'no overflow events ' + over);
    await c.close();
    // opportunities mobile
    [c, p] = await ctx(390, lang);
    await p.goto(B + 'opportunities.html', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.querySelector('.pg-bar').scrollIntoView());
    await p.screenshot({ path: `/tmp/s42-op-390-${lang}.png` });
    const rows = await p.evaluate(() => new Set([...document.querySelectorAll('#oType button')].map(x => Math.round(x.getBoundingClientRect().top))).size);
    ok(rows === 1, 'opp type tabs one row ' + rows);
    ok(!(await p.isVisible('#oFlags')), 'flags hidden until sheet');
    await p.click('.pg-fbtn'); await p.waitForTimeout(400);
    await p.click('#oFlags button[data-f="remote"]'); await p.waitForTimeout(100);
    await p.screenshot({ path: `/tmp/s42-opsheet-390-${lang}.png` });
    await p.click('[data-fs-reset]'); await p.waitForTimeout(100);
    ok(await p.getAttribute('#oFlags button[data-f="remote"]', 'aria-pressed') === 'false', 'reset clears flags');
    await p.keyboard.press('Escape'); await p.waitForTimeout(700);
    ok(!(await p.isVisible('#oFlags')), 'esc closes');
    await c.close();
    // desktop: filters inline, no button
    [c, p] = await ctx(1280, lang);
    await p.goto(B + 'events.html#list', { waitUntil: 'networkidle' });
    ok(!(await p.isVisible('.pg-fbtn')) && await p.isVisible('#eDate') && await p.isVisible('#eQ'), 'desktop events inline ' + lang);
    await p.evaluate(() => document.querySelector('.pg-bar').scrollIntoView()); await p.evaluate(() => scrollBy(0, -100));
    await p.screenshot({ path: `/tmp/s42-ev-1280-${lang}.png` });
    await p.goto(B + 'opportunities.html', { waitUntil: 'networkidle' });
    ok(await p.isVisible('#oFlags') && await p.isVisible('#oQ'), 'desktop opp inline ' + lang);
    await p.evaluate(() => document.querySelector('.pg-bar').scrollIntoView()); await p.evaluate(() => scrollBy(0, -100));
    await p.screenshot({ path: `/tmp/s42-op-1280-${lang}.png` });
    await c.close();
    // logged in mobile: account menu + drawer
    [c, p] = await ctx(390, lang);
    await p.goto(B + 'rights.html', { waitUntil: 'networkidle' });
    await p.evaluate(async () => { await HEAuth.seedDemo(); }); await p.reload({ waitUntil: 'networkidle' });
    await p.click('.acct-btn'); await p.waitForTimeout(250);
    const mb = await p.evaluate(() => { const r = document.querySelector('.acct-menu').getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth }; });
    ok(mb.l >= 0 && mb.r <= mb.w, 'acct menu inside screen ' + JSON.stringify(mb));
    await p.screenshot({ path: `/tmp/s42-acct-390-${lang}.png` });
    await p.keyboard.press('Escape');
    await p.click('#menuBtn'); await p.waitForTimeout(500);
    await p.screenshot({ path: `/tmp/s42-drawer-390-${lang}.png` });
    await c.close();
    // sheet sticky head
    [c, p] = await ctx(390, lang);
    await p.setViewportSize({ width: 390, height: 560 });
    await p.goto(B + 'labs.html', { waitUntil: 'networkidle' });
    await p.click('#helpFab'); await p.waitForTimeout(400);
    const y0 = await p.evaluate(() => document.querySelector('#helpSheet .sheet-head').getBoundingClientRect().top);
    await p.evaluate(() => { document.querySelector('#helpSheet .sheet-box').scrollTop = 400; }); await p.waitForTimeout(200);
    const y1 = await p.evaluate(() => document.querySelector('#helpSheet .sheet-head').getBoundingClientRect().top);
    ok(Math.abs(y0 - y1) < 2, `sheet head fixed ${y0} ${y1}`);
    await p.screenshot({ path: `/tmp/s42-sheet-390-${lang}.png` });
    await c.close();
  }
  console.log('PASS', pass, 'FAIL', fail);
  console.log('ERRORS', errs.length ? errs.join('\n') : 'none');
  await b.close();
})();
