const { chromium } = require('/opt/node-tools/node_modules/playwright');
const B = 'http://127.0.0.1:8123/';
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const TOP = ['cyberbullying', 'blackmail', 'ai-fake-photos', 'account-hacking'];
(async () => {
  const br = await chromium.launch(); const errs = [];
  for (const [w, h, lang] of [[1360, 900, 'ar'], [390, 844, 'ar'], [1360, 900, 'en']]) {
    const ctx = await br.newContext({ viewport: { width: w, height: h } });
    if (lang === 'en') await ctx.addInitScript(() => localStorage.setItem('he-lang', 'en'));
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/404|Failed to load/.test(m.text())) errs.push(p.url() + ' ' + m.text()); });
    for (const t of TOP) {
      const tag = `${t}-${w}-${lang}`;
      await p.goto(B + 'labs.html');
      await Promise.all([p.waitForURL(`**/lab-${t}.html#sim`), p.click(`a.lab[href="lab-${t}.html#sim"]`)]);
      await p.waitForSelector('#sim .sim-choice');
      ok(await p.getAttribute('#sim', 'data-step') === '1', tag + ' starts at decision 1');
      const sits = new Set();
      for (let d = 1; d <= 3; d++) {
        const n = (await p.$$('#sim .sim-choice')).length;
        ok(n >= 2 && n <= 3, `${tag} d${d}: ${n} choices`);
        sits.add(await p.textContent('#simSit'));
        const choices = await p.$$('#sim .sim-choice');
        await choices[d % n].click();
        ok(await p.isVisible('#simFb'), `${tag} d${d}: feedback`);
        ok((await p.$$('#sim .sim-choice:disabled')).length === n - 1, `${tag} d${d}: other choices locked`);
        if (w === 1360 && d === 1) { await p.waitForTimeout(350); await p.locator('#sim').screenshot({ path: `/tmp/s31-${t}-${lang}-fb.png` }); }
        await p.click('#sim [data-act=next]');
      }
      ok(await p.getAttribute('#sim', 'data-step') === 'end', tag + ' summary');
      const tk = (await p.$$('#sim .sim-ticks li')).length; ok(tk >= 2 && tk <= 4, tag + ' takeaways ' + tk);
      ok((await p.$$('#sim .sim-steps li')).length >= 3, tag + ' safest steps');
      ok(await p.isVisible('#sim .sim-card--help a[href="#help"]'), tag + ' help route');
      if (w !== 1360 || lang === 'en') {} else await p.locator('#sim').screenshot({ path: `/tmp/s31-${t}-end.png` });
      ok(await p.isVisible('#sim a[href="labs.html"]'), tag + ' back to labs');
      await p.click('#sim .sim-acts [data-act=restart]');
      ok(await p.getAttribute('#sim', 'data-step') === '1', tag + ' restart');
      ok(await p.isVisible('#quickExit'), tag + ' quick exit');
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(ov <= 0, tag + ' no overflow ' + ov);
      if (w === 390) { await p.locator('#sim').screenshot({ path: `/tmp/s31-${t}-m.png` }); }
    }
    await ctx.close();
  }
  // blackmail video still plays
  const p = await br.newPage(); await p.goto(B + 'lab-blackmail.html'); await p.click('.sim-vd summary'); await p.click('#plStart'); await p.waitForTimeout(800);
  ok(await p.evaluate(() => !document.querySelector('#bmVideo').paused), 'blackmail optional video plays');
  await p.goto(B + 'lab-cyberbullying.html'); await p.click('.sim-vd summary'); await p.click('#plStart'); await p.waitForTimeout(800);
  ok(await p.evaluate(() => !document.querySelector('#player video').paused), 'cyberbullying optional video plays');
  console.log('ERRORS', errs.length ? errs : 'none');
  await br.close();
})();
