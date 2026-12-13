const { chromium } = require('/opt/node-tools/node_modules/playwright');
const B = 'http://127.0.0.1:8123/';
const PAGES = ['index.html', 'about.html', 'community.html', 'opportunities.html', 'events.html', 'event.html?id=e1', 'safe-space.html', 'stories.html', 'story.html?id=s1', 'join.html?role=member', 'labs.html', 'lab-blackmail.html', 'lab-cyberbullying.html', 'lab-account-hacking.html', 'lab-ai-fake-photos.html', 'login.html', 'account.html'];
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1360, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(p.url() + ' ' + m.text()); });
  const hdr = async () => p.evaluate(() => {
    const vis = el => !!el && el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden';
    const join = [...document.querySelectorAll('.hdr-cta a.btn')].filter(vis).map(a => a.textContent.trim());
    const acct = document.querySelector('.hdr .acct-btn');
    return { join, acct: vis(acct), name: acct ? acct.querySelector('.acct-name').textContent : null, img: !!(acct && acct.querySelector('img')) };
  });
  // logged out
  for (const pg of PAGES.slice(0, 15)) {
    await p.goto(B + pg); const h = await hdr();
    ok(!h.acct && h.join.some(t => /انضمي/.test(t)), `logged-out ${pg}: join visible, no account control (${h.join.join('|')})`);
  }
  // demo login
  await p.goto(B + 'login.html');
  await Promise.all([p.waitForURL('**/account.html'), p.click('#demoLogin')]);
  await p.waitForSelector('#acc:not([hidden])');
  for (const pg of PAGES) {
    await p.goto(B + pg); const h = await hdr();
    ok(h.acct && h.join.length === 0 && h.name === 'سلمى' && h.img, `logged-in ${pg}: avatar+name, no join/login (${h.name}, visible btns ${h.join.length})`);
  }
  // dropdown
  await p.goto(B + 'index.html');
  await p.click('.hdr .acct-btn');
  ok(await p.isVisible('#acctMenu0'), 'dropdown opens');
  const items = await p.$$eval('#acctMenu0 [role=menuitem]', a => a.map(x => x.textContent.trim()));
  ok(items.join('|') === 'الملف الشخصي|إعدادات الحساب|تسجيل الخروج', 'dropdown items: ' + items.join('|'));
  ok(await p.getAttribute('.hdr .acct-btn', 'aria-expanded') === 'true', 'aria-expanded true');
  await p.keyboard.press('Escape');
  ok(!(await p.isVisible('#acctMenu0')), 'Escape closes');
  await p.click('.hdr .acct-btn'); await p.mouse.click(30, 600);
  ok(!(await p.isVisible('#acctMenu0')), 'outside click closes');
  await p.click('.hdr .acct-btn'); await p.screenshot({ path: '/tmp/s-dd-ar.png', clip: { x: 0, y: 0, width: 1360, height: 480 } });
  await Promise.all([p.waitForURL('**/account.html#profile'), p.click('#acctMenu0 a[href="account.html#profile"]')]); await p.waitForTimeout(400);
  ok(await p.isVisible('#p-profile') && !(await p.isVisible('#p-overview')), 'profile link opens profile tab');
  await p.goto(B + 'index.html'); await p.click('.hdr .acct-btn');
  await Promise.all([p.waitForURL('**/account.html#settings'), p.click('#acctMenu0 a[href="account.html#settings"]')]); await p.waitForTimeout(400);
  ok(await p.isVisible('#p-settings'), 'settings link opens settings tab');
  // account overview
  await p.goto(B + 'account.html'); await p.waitForSelector('#acc:not([hidden])');
  ok((await p.textContent('#accName')) === 'سلمى أحمد', 'name in header');
  ok(await p.isVisible('#accDemo'), 'demo banner shown');
  ok((await p.textContent('#ovSaved')) === '٣', 'saved count 3: ' + await p.textContent('#ovSaved'));
  ok((await p.$$('#ovSavedList li')).length === 3, '3 recently saved');
  ok((await p.$$('#ovEvList li')).length === 2, '2 upcoming events: ' + await p.textContent('#ovEvH'));
  ok((await p.$$('#ovAct li')).length === 4, '4 recent activity');
  ok(/٨٠/.test(await p.textContent('#ovRing')), 'completion 80%');
  await p.screenshot({ path: '/tmp/s-acc-ar.png', fullPage: true });
  // saved
  await p.click('.acc-nav a[data-tab=saved]'); await p.waitForTimeout(250);
  ok((await p.$$('#svList li')).length === 3, 'saved listing 3');
  ok((await p.$$('#svTabs button')).length === 4, 'saved type tabs');
  await p.click('#svTabs [data-svt=grant]'); ok((await p.$$('#svList li')).length === 1, 'filter grant 1');
  await p.click('#svTabs [data-svt=all]');
  await p.screenshot({ path: '/tmp/s-saved-ar.png', fullPage: true });
  const href = await p.getAttribute('#svList li a.btn', 'href');
  ok(/opportunities\.html\?open=o\d/.test(href), 'view details link ' + href);
  for (let i = 0; i < 3; i++) await p.click('#svList [data-unsave]');
  ok(await p.isVisible('#svEmpty'), 'empty state after removing all');
  await p.click('.acc-nav a[data-tab=overview]'); await p.waitForTimeout(250);
  ok(await p.isVisible('#ovSavedEmpty'), 'overview empty saved state');
  // save from opportunities → logged activity
  await p.goto(B + 'opportunities.html'); await p.click('li.opp[data-id=o5] [data-save]');
  await p.goto(B + 'account.html#saved'); await p.waitForSelector('#acc:not([hidden])');
  ok((await p.$$('#svList li')).length === 1, 'saved from opportunities appears');
  await p.click('.acc-nav a[data-tab=activity]'); await p.waitForTimeout(250);
  ok(/كتابة السيرة/.test(await p.textContent('#acList li')), 'activity logs the save');
  // edit profile
  await p.click('.acx-edit'); await p.waitForTimeout(250);
  ok(await p.isVisible('#prForm'), 'edit form opens');
  await p.fill('#pName', ''); await p.click('#prForm button[type=submit]');
  ok(await p.isVisible('#pNameE'), 'validation on empty name');
  await p.fill('#pName', 'سلمى أحمد علي'); await p.fill('#pBio', 'بحب التصميم.');
  await p.click('#pInt [data-int=training]');
  await p.click('#prForm button[type=submit]');
  await p.waitForFunction(() => location.hash === '#profile');
  ok((await p.textContent('#accName')) === 'سلمى أحمد علي', 'name updated in profile header');
  ok(/تدريبات/.test(await p.textContent('#prDl')), 'interests saved');
  ok((await p.textContent('.hdr .acct-full')) === 'سلمى أحمد علي', 'header updates live after edit');
  await p.reload(); await p.waitForSelector('#acc:not([hidden])');
  ok((await p.textContent('.hdr .acct-full')) === 'سلمى أحمد علي', 'persists after refresh');
  // EN
  await p.click('.hdr [data-lang-toggle]');
  await p.goto(B + 'account.html'); await p.waitForSelector('#acc:not([hidden])');
  const en = await hdr();
  ok(en.acct && en.join.length === 0, 'EN logged-in header');
  ok(await p.evaluate(() => document.dir) === 'ltr', 'EN dir ltr');
  await p.click('.hdr .acct-btn');
  const itemsEn = await p.$$eval('#acctMenu0 [role=menuitem]', a => a.map(x => x.textContent.trim()));
  ok(itemsEn.join('|') === 'My profile|Account settings|Log out', 'EN items ' + itemsEn.join('|'));
  await p.screenshot({ path: '/tmp/s-acc-en.png', fullPage: false });
  await p.keyboard.press('Escape');
  await p.click('.hdr [data-lang-toggle]');
  // event registration logs
  await p.goto(B + 'event.html?id=e4');
  await p.fill('#rName', 'سلمى'); await p.fill('#rContact', 'salma.ahmed@example.com'); await p.check('#rConsent');
  await p.click('#rgForm button[type=submit]'); await p.waitForSelector('#rgDone:not([hidden])');
  await p.goto(B + 'account.html#activity'); await p.waitForSelector('#acc:not([hidden])');
  ok(/دايرة كلام/.test(await p.textContent('#acList li')), 'event registration logged');
  // mobile
  const m = await ctx.newPage(); await m.setViewportSize({ width: 390, height: 844 });
  await m.goto(B + 'events.html');
  ok(await m.isVisible('.hdr .acct-btn'), 'mobile avatar visible');
  await m.click('#menuBtn'); await m.waitForTimeout(400);
  ok(await m.isVisible('.drawer-acct'), 'mobile drawer account block');
  const dj = await m.$$eval('#drawer nav a, #drawer > a.btn', a => a.filter(x => x.offsetParent).map(x => x.textContent.trim()));
  ok(!dj.some(t => /انضمي|دخول/.test(t)), 'drawer has no join/login: ' + dj.join('|'));
  await m.screenshot({ path: '/tmp/s-drawer.png' });
  await m.click('#drawerClose'); await m.waitForTimeout(300);
  await m.goto(B + 'account.html'); await m.waitForSelector('#acc:not([hidden])');
  await m.screenshot({ path: '/tmp/s-acc-m.png', fullPage: true });
  for (const [w, pg] of [[390, 'account.html'], [390, 'account.html#saved'], [390, 'account.html#edit'], [820, 'account.html'], [820, 'index.html'], [1360, 'account.html#edit']]) {
    await m.setViewportSize({ width: w, height: 900 }); await m.goto(B + pg); await m.waitForTimeout(350);
    const ov = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(ov <= 0, `no overflow ${w} ${pg} (${ov})`);
  }
  await m.setViewportSize({ width: 820, height: 900 }); await m.goto(B + 'account.html'); await m.waitForTimeout(350);
  await m.screenshot({ path: '/tmp/s-acc-t.png', fullPage: true });
  // logout
  await p.goto(B + 'about.html'); await p.click('.hdr .acct-btn');
  await Promise.all([p.waitForLoadState('load'), p.click('#acctMenu0 [data-logout]')]);
  await p.waitForTimeout(500);
  const lo = await hdr();
  ok(!lo.acct && lo.join.length === 2, 'logout restores logged-out header: ' + lo.join.join('|'));
  await p.goto(B + 'account.html'); await p.waitForURL('**/login.html**');
  ok(true, 'account guard after logout');
  // regular signup user, no demo data
  await p.goto(B + 'signup.html');
  await p.fill('#sNick', 'mona_t'); await p.fill('#sEmail', 'mona@example.com'); await p.fill('#sPw', 'abc12345'); await p.fill('#sPw2', 'abc12345');
  await p.check('#signupForm input[type=checkbox]').catch(() => {});
  await p.click('#signupForm button[type=submit]'); await p.waitForTimeout(600);
  await p.goto(B + 'account.html'); await p.waitForSelector('#acc:not([hidden])');
  ok(!(await p.isVisible('#accDemo')) && await p.isVisible('#accLocal'), 'non-demo user: local banner, no sample banner');
  ok(await p.isVisible('#ovSavedEmpty'), 'non-demo empty saved');
  ok(/ممكن تعجبك/.test(await p.textContent('#ovEvH')), 'suggested events for new user');
  const h2 = await hdr(); ok(h2.acct && !h2.img && h2.name === 'mona_t', 'initial avatar for new user');
  await p.screenshot({ path: '/tmp/s-acc-new.png', fullPage: true });
  console.log('ERRORS', errs.length ? errs : 'none');
  await br.close();
})();
