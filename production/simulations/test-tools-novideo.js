const { chromium } = require('/opt/node-tools/node_modules/playwright');
const B = 'http://127.0.0.1:8123/';
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const TOP = ['cyberbullying', 'blackmail', 'ai-fake-photos', 'account-hacking'];
const AITOOLS = ['Google Lens', 'TinEye', 'Google Gemini', 'OpenAI Verify', 'Content Credentials', 'Forensically', 'StopNCII', 'Take It Down'];
(async () => {
  const br = await chromium.launch(); const errs = [];
  for (const [w, lang] of [[1360, 'ar'], [390, 'ar'], [1360, 'en']]) {
    const ctx = await br.newContext({ viewport: { width: w, height: 900 } });
    if (lang === 'en') await ctx.addInitScript(() => localStorage.setItem('he-lang', 'en'));
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(p.url() + ' ' + m.text()); });
    p.on('requestfailed', r => errs.push('reqfail ' + r.url()));
    p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(B)) errs.push(r.status() + ' ' + r.url()); });
    for (const t of TOP) {
      const tag = `${t}-${w}-${lang}`;
      await p.goto(B + `lab-${t}.html`); await p.waitForSelector('#sim .sim-choice');
      const v = await p.evaluate(() => ({ video: document.querySelectorAll('video,track,source[type^="video"],.player,.vslot,.sim-vd,[data-video],#vTpl,#plStart').length,
        text: /video|فيديو|قيد الإنتاج|in production/i.test(document.body.innerText), html: /assets\/video|\.vtt|\.mp4|poster=/i.test(document.documentElement.outerHTML) }));
      ok(v.video === 0, tag + ' no video elements'); ok(!v.text, tag + ' no video wording'); ok(!v.html, tag + ' no video references in markup');
      const tools = await p.$$eval('.tl-id', a => a.map(x => { const b = x.querySelector('.tl-brand'); const h = x.querySelector('h4').textContent.trim(); return b ? b.textContent.trim() + ' · ' + h : h; }));
      if (t === 'ai-fake-photos') {
        ok(AITOOLS.every(n => tools.includes(n)) && tools.length === 8, tag + ' AI tools: ' + tools.join(', '));
        ok(await p.isVisible('.tl-warn'), tag + ' safety warning box');
        const links = await p.$$eval('.tl .tl-link', a => a.map(x => [x.href, x.target, x.rel]));
        ok(links.every(l => /^https:\/\//.test(l[0]) && l[1] === '_blank' && /noopener/.test(l[2])), tag + ' tool links external + new tab');
        ok(await p.$$eval('#help a[href*="stopncii"], #help a[href*="takeitdown"]', a => a.length) === 0, tag + ' no duplicate StopNCII/TakeItDown in help');
      } else if (t === 'account-hacking') {
        ok(tools.length === 7 && tools.every(n => /Google|Facebook|Instagram|Meta/.test(n)), tag + ' recovery resources: ' + tools.join(', '));
        ok(!(await p.$('a[href*="tineye"],a[href*="lens.google"],a[href*="29a.ch"]')), tag + ' no image tools');
      } else {
        ok(tools.length === 0, tag + ' no tool cards forced');
        ok(!(await p.$('a[href*="tineye"],a[href*="lens.google"],a[href*="openai.com/research/verify"]')), tag + ' no AI image tools');
      }
      // simulation still works end to end
      for (let d = 0; d < 3; d++) { await p.click('#sim .sim-choice >> nth=0'); await p.click('#sim [data-act=next]'); }
      ok(await p.getAttribute('#sim', 'data-step') === 'end', tag + ' simulation completes');
      ok(await p.isVisible('#quickExit') && await p.isVisible('.help-fab'), tag + ' quick exit + help');
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(ov <= 0, tag + ' no overflow ' + ov);
      // support form still works
      await p.fill('#sfContact', '01012345678'); await p.check('#sfConsent'); await p.click('#sForm button[type=submit]');
      ok(await p.isVisible('#sDone'), tag + ' support form');
      if (w === 1360 && lang === 'ar' && (t === 'ai-fake-photos' || t === 'account-hacking')) { const s = await p.$(t === 'ai-fake-photos' ? '#tools' : '#recovery'); await s.screenshot({ path: `/tmp/s33-${t}.png` }); }
      if (w === 390 && t === 'ai-fake-photos') { const s = await p.$('#tools'); await s.screenshot({ path: '/tmp/s33-ai-m.png' }); }
    }
    await ctx.close();
  }
  console.log('ERRORS', errs.length ? errs : 'none');
  await br.close();
})();
