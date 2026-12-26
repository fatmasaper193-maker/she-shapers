/* هي Shapes · Homepage behaviour */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = k => window.HE.t(k);

  /* ---------- Demo account (no real auth provider is connected yet) ----------
     Kept only in this browser's localStorage. Passwords are stored as a SHA-256
     hash for the demo flow only: this is NOT secure storage and not a real login.
     Swap HEAuth's methods for the real provider when it is connected. */
  const HEAuth = (() => {
    const UK = 'he-demo-users', SK = 'he-demo-session';
    const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (_) { return d; } };
    const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
    const users = () => read(UK, {});
    const hash = async pw => {
      if (window.crypto && crypto.subtle) {
        const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('he-demo:' + pw));
        return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
      }
      return 'plain:' + btoa(unescape(encodeURIComponent(pw)));
    };
    const find = id => {
      const u = users(), k = String(id || '').trim().toLowerCase();
      return u[k] || Object.values(u).find(x => x.nick.toLowerCase() === k) || null;
    };
    const save = rec => { const u = users(); u[rec.email] = rec; write(UK, u); };
    return {
      user: () => { const s = read(SK, null); return s ? (users()[s.email] || null) : null; },
      find, save,
      async signUp({ nick, email, password }) {
        email = email.trim().toLowerCase();
        if (users()[email]) return { error: 'emailTaken' };
        if (find(nick)) return { error: 'nickTaken' };
        const rec = { nick: nick.trim(), name: nick.trim(), email, hash: await hash(password), created: Date.now(), saved: [], savedAt: {}, events: [], interests: [], activity: [{ type: 'joined', ref: null, at: Date.now() }] };
        save(rec); write(SK, { email }); return { user: rec };
      },
      async logIn(id, password) {
        const rec = find(id);
        if (!rec || rec.hash !== await hash(password)) return { error: 'invalid' };
        write(SK, { email: rec.email }); return { user: rec };
      },
      async checkPassword(rec, pw) { return rec.hash === await hash(pw); },
      async setPassword(rec, pw) { rec.hash = await hash(pw); save(rec); },
      update(rec, changes) {
        const u = users();
        if (changes.email && changes.email !== rec.email) {
          if (u[changes.email]) return { error: 'emailTaken' };
          delete u[rec.email]; write(UK, u); write(SK, { email: changes.email });
        }
        Object.assign(rec, changes); save(rec); return { user: rec };
      },
      remove(rec) { const u = users(); delete u[rec.email]; write(UK, u); localStorage.removeItem(SK); },
      logOut() { localStorage.removeItem(SK); },
      /* Activity log + saved dates (kept on the demo record only) */
      log(rec, type, ref) {
        rec.activity = [{ type, ref: ref || null, at: Date.now() }, ...(rec.activity || [])].slice(0, 40); save(rec);
      },
      isSaved: (rec, id) => !!rec && (rec.saved || []).includes(id),
      toggleSave(rec, id) {
        const on = !(rec.saved || []).includes(id);
        rec.saved = on ? [id, ...(rec.saved || [])] : (rec.saved || []).filter(x => x !== id);
        rec.savedAt = Object.assign({}, rec.savedAt);
        if (on) rec.savedAt[id] = Date.now(); else rec.savedAt[id] = undefined;
        save(rec); if (on) this.log(rec, 'save', id); return on;
      },
      addEvent(rec, id) {
        if (!(rec.events || []).includes(id)) { rec.events = [...(rec.events || []), id]; save(rec); this.log(rec, 'event', id); }
      },
      name: rec => (window.HE && window.HE.lang === 'en' && rec.nameEn) || rec.name || rec.nick,
      bio: rec => (window.HE && window.HE.lang === 'en' && rec.bioEn) || rec.bio || '',
      avatar(rec, cls) {
        const n = (this.name(rec) || '?').trim();
        return rec.avatar
          ? `<span class="${cls}"><img src="${esc(rec.avatar)}" alt="" width="80" height="80"></span>`
          : `<span class="${cls} is-initial" style="--av:${esc(rec.color || 'var(--saffron)')}">${esc(n[0] || '?')}</span>`;
      },
      /* Clearly labelled demo account: sample data only, no real applications or registrations. */
      DEMO: { email: 'salma.ahmed@example.com', password: 'Salma2026' },
      async seedDemo() {
        const d = 864e5, now = Date.now();
        const rec = { demo: true, nick: 'سلمى', name: 'سلمى أحمد', nameEn: 'Salma Ahmed', email: this.DEMO.email,
          bio: 'طالبة إعلام في جامعة طنطا، بحب التصميم والكتابة، وبدوّر على أول تدريب عملي.',
          bioEn: 'Media student at Tanta University. I love design and writing, and I\'m looking for my first hands-on training.',
          avatar: 'assets/photos/avatar-salma.webp', interests: [], hash: await hash(this.DEMO.password), created: now - 12 * d,
          saved: ['o2', 'o3', 'o6'], savedAt: { o2: now - 2 * d, o3: now - 5 * d, o6: now - 9 * d }, events: ['e1', 'e3'],
          activity: [{ type: 'save', ref: 'o2', at: now - 2 * d }, { type: 'event', ref: 'e1', at: now - 3 * d }, { type: 'profile', ref: null, at: now - 4 * d },
            { type: 'save', ref: 'o3', at: now - 5 * d }, { type: 'event', ref: 'e3', at: now - 7 * d }, { type: 'save', ref: 'o6', at: now - 9 * d }, { type: 'joined', ref: null, at: now - 12 * d }] };
        save(rec); write(SK, { email: rec.email }); return { user: rec };
      },
      /* Login always returns to the intended action: only same-site relative paths are accepted. */
      safeNext(n) { return n && /^[a-z0-9-]+\.html([?#][^\s]*)?$/i.test(n) ? n : null; }
    };
  })();
  window.HEAuth = HEAuth;

  /* ---------- Site-wide links to pages built in later phases ---------- */
  const relink = (a, href) => { a.setAttribute('href', href); a.removeAttribute('data-soon'); };
  const ROLES = { member: 'member', mentor: 'mentor', volunteer: 'volunteer', partner: 'partner' };
  $$('a[data-soon="stories"]').forEach(a => relink(a, 'stories.html'));
  $$('a[data-soon]').forEach(a => { if (ROLES[a.dataset.soon]) relink(a, 'join.html?role=' + a.dataset.soon); });
  $$('a[data-soon="events"]').forEach(a => relink(a, 'events.html'));
  $$('a[data-soon="rights"]').forEach(a => relink(a, 'rights.html'));
  $$('a[data-soon="safety"]').forEach(a => relink(a, 'labs.html'));
  $$('a[data-soon="safe"]').forEach(a => relink(a, 'safe-space.html'));
  $$('a[data-soon="opps"]').forEach(a => relink(a, 'opportunities.html'));
  $$('.nav a, .drawer nav a, .ftr a').forEach(a => {
    const h = a.getAttribute('href') || '';
    if (a.dataset.en === 'Events' && /(^|index\.html)#events$/.test(h)) relink(a, 'events.html');
    if (a.dataset.en === 'Join us' && /(^|index\.html)#join$/.test(h)) relink(a, 'join.html');
  });
  $$('.hdr-cta a.btn').forEach(a => { if (/(^|index\.html)#join$/.test(a.getAttribute('href') || '')) relink(a, 'join.html'); });
  /* ---------- Header: logged-out vs logged-in (demo account) ---------- */
  const me = HEAuth.user();
  $$('a[data-soon="login"]').forEach(a => relink(a, 'login.html'));
  if (me) {
    document.documentElement.classList.add('is-authed');
    const chev = '<svg class="acct-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    const ic = d => `<svg class="acct-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    const IC = { user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6', gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1', out: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9', mark: 'M6 4h12v17l-6-4-6 4z' };
    const demoChip = '<span class="acct-demo" data-en="Demo account">حساب تجريبي</span>';
    const items = `
        <a role="menuitem" href="account.html#profile">${ic(IC.user)}<span data-en="My profile">الملف الشخصي</span></a>
        <a role="menuitem" href="account.html#settings">${ic(IC.gear)}<span data-en="Account settings">إعدادات الحساب</span></a>
        <button role="menuitem" type="button" class="acct-logout" data-logout>${ic(IC.out)}<span data-en="Log out">تسجيل الخروج</span></button>`;
    $$('.hdr-cta').forEach((cta, i) => {
      $$('a.btn', cta).forEach(a => { a.hidden = true; });
      const box = document.createElement('div');
      box.className = 'acct';
      box.innerHTML = `<button type="button" class="acct-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="acctMenu${i}">${HEAuth.avatar(me, 'acct-av')}<span class="acct-name"></span>${chev}<span class="sr-only" data-en="Account menu">قائمة الحساب</span></button>
        <div class="acct-menu" id="acctMenu${i}" role="menu" hidden>
          <div class="acct-mh">${HEAuth.avatar(me, 'acct-av acct-av--lg')}<div><strong class="acct-full"></strong><span class="acct-mail" dir="ltr">${esc(me.email)}</span>${demoChip}</div></div>
          ${items}
        </div>`;
      cta.appendChild(box);
      const btn = $('.acct-btn', box), menu = $('.acct-menu', box);
      const close = focus => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); box.classList.remove('open'); if (focus) btn.focus(); };
      const open = () => { menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); box.classList.add('open'); };
      btn.addEventListener('click', () => (menu.hidden ? open() : close()));
      btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open(); $('[role=menuitem]', menu).focus(); } });
      menu.addEventListener('keydown', e => {
        const its = $$('[role=menuitem]', menu), k = its.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); its[(k + 1) % its.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); its[(k - 1 + its.length) % its.length].focus(); }
        else if (e.key === 'Tab') close();
      });
      document.addEventListener('click', e => { if (!box.contains(e.target)) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) close(true); });
    });
    /* Mobile drawer: an account block replaces Join us / Log in */
    $$('.drawer').forEach(dr => {
      $$('a.btn', dr).forEach(a => { a.hidden = true; });
      $$('nav a', dr).forEach(a => { if (/join\.html$|#join$/.test(a.getAttribute('href') || '')) a.hidden = true; });
      const blk = document.createElement('div');
      blk.className = 'drawer-acct';
      blk.innerHTML = `<a class="drawer-acct-id" href="account.html">${HEAuth.avatar(me, 'acct-av acct-av--lg')}<div><strong class="acct-full"></strong><span class="acct-mail" dir="ltr">${esc(me.email)}</span>${demoChip}</div></a>
        <div class="drawer-acct-links">${items.replace(/role="menuitem" /g, '').replace(/<a href="account\.html#(profile|settings)">[\s\S]*?<\/a>/g, '')}</div>`;
      const nv = $('nav', dr); if (nv) nv.after(blk); else dr.append(blk);
    });
    const names = () => {
      const cur = HEAuth.user(); if (cur) Object.assign(me, cur);
      $$('.acct-btn .acct-av, .acct-mh .acct-av, .drawer-acct .acct-av').forEach(el => { el.outerHTML = HEAuth.avatar(me, el.className.replace(/\s*is-initial/, '')); });
      $$('.acct-mail').forEach(e => { e.textContent = me.email; });
      const full = HEAuth.name(me), first = full.split(/\s+/)[0];
      $$('.acct-name').forEach(e => { e.textContent = first; });
      $$('.acct-full').forEach(e => { e.textContent = full; });
      $$('.acct-btn').forEach(b => b.setAttribute('title', full));
    };
    names(); window.HE.onChange(names); HEAuth.refreshHeader = names;
    document.addEventListener('click', e => {
      if (!e.target.closest('[data-logout]')) return;
      HEAuth.logOut();
      if (/account\.html$/.test(location.pathname)) location.href = 'index.html'; else location.reload();
    });
    if (window.HE.lang === 'en') window.HE.refresh();
  }

  /* ---------- Hero crowd: characters from the official sheet ---------- */
  const CHARS = ['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10'];
  const TINTS = ['#7B3FA8', '#FF9CBB', '#FFB703', '#B04AA8', '#2EC4B6', '#FF6B8B', '#4B1D72'];
  const crowd = $('#crowd');
  if (crowd) {
  const layout = () => {
    const w = crowd.clientWidth;
    const cols = w >= 1280 ? 7 : w >= 980 ? 6 : w >= 700 ? 5 : 4;
    const rows = w >= 700 ? 3 : 5;
    return { cols, rows };
  };
  let lastKey = '';
  const buildCrowd = () => {
    const { cols, rows } = layout();
    const key = cols + 'x' + rows;
    if (key === lastKey) return;
    lastKey = key;
    crowd.style.setProperty('--cols', cols);
    crowd.style.setProperty('--rows', rows);
    let s = 7, out = [];
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    // order so no character sits next to or right above itself
    const grid = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let pick, tries = 0;
      do { pick = CHARS[Math.floor(rnd() * CHARS.length)]; tries++; }
      while (tries < 40 && (grid[r * cols + c - 1] === pick || grid[(r - 1) * cols + c] === pick || grid[(r - 1) * cols + c - 1] === pick || grid[(r - 1) * cols + c + 1] === pick));
      grid.push(pick);
      const flip = out.filter(x => x.pick === pick).length % 2 === 1;
      out.push({ pick, flip, tint: TINTS[(r * 3 + c * 2) % TINTS.length], x: 40 + Math.round(rnd() * 20) });
    }
    crowd.innerHTML = out.map(o => `<div class="tile" style="--tint:${o.tint}"><img src="assets/chars/${o.pick}.webp" alt="" decoding="async" style="object-position:${o.x}% 20%${o.flip ? ';transform:scaleX(-1)' : ''}"></div>`).join('');
  };
  buildCrowd();
  const ro = new ResizeObserver(buildCrowd);
  ro.observe(crowd);
  }

  /* ---------- Sticky header ---------- */
  const hdr = $('#hdr');
  const onScroll = () => hdr.classList.toggle('is-stuck', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  let toastT;
  const say = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('show'), 2800);
  };

  /* ---------- Dialogs ---------- */
  let lastFocus = null;
  const openDlg = el => {
    lastFocus = document.activeElement;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    const f = el.querySelector('input,button:not([hidden]),a[href]');
    setTimeout(() => f && f.focus(), 60);
  };
  const closeDlg = el => {
    el.classList.remove('open');
    if (!$$('.sheet.open,.drawer.open').length) document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  window.HEUI = { openHelp: () => openDlg($('#helpSheet')), say, open: el => openDlg(el), close: el => closeDlg(el) };
  $$('.sheet').forEach(s => {
    s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) closeDlg(s); });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const dlg = $('.sheet.open .sheet-box') || $('.drawer.open');
    if (!dlg) return;
    const items = $$('a[href],button,input,select', dlg).filter(x => x.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Mobile drawer ---------- */
  const drawer = $('#drawer'), menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => { openDlg(drawer); menuBtn.setAttribute('aria-expanded', 'true'); });
  const closeDrawer = () => { closeDlg(drawer); menuBtn.setAttribute('aria-expanded', 'false'); };
  $('#drawerClose').addEventListener('click', closeDrawer);
  $$('nav a', drawer).forEach(a => a.addEventListener('click', () => { if (!a.dataset.soon) closeDrawer(); }));

  /* ---------- Get help ---------- */
  const help = $('#helpSheet');
  $('#helpFab').addEventListener('click', () => openDlg(help));
  $$('[data-open-help]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openDlg(help); }));

  /* ---------- Quick exit ---------- */
  const NEUTRAL = 'https://www.google.com/search?q=weather';
  const quickExit = () => {
    document.title = T('quickExitTitle');
    document.body.innerHTML = '';
    document.body.style.background = '#fff';
    try { window.top.location.replace(NEUTRAL); } catch (_) { location.replace(NEUTRAL); }
  };
  window.HEUI.quickExit = quickExit;
  const qx = $('#quickExit'); if (qx) qx.addEventListener('click', quickExit);
  $$('[data-quick-exit]').forEach(b => b.addEventListener('click', quickExit));
  let escAt = 0;
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const now = Date.now();
    if (now - escAt < 600) { quickExit(); return; }
    escAt = now;
    const open = $('.sheet.open');
    if (open) closeDlg(open);
    else if (drawer.classList.contains('open')) closeDrawer();
  });

  /* ---------- Pages not built in this iteration ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-soon]');
    if (!a) return;
    e.preventDefault();
    say(T('soon')(T('pages')[a.dataset.soon] || a.textContent.trim()));
  });

  /* ---------- Events (sample data) ---------- */
  const EVENTS = [
    { id: 'e1', type: 'workshop', mode: ['online'], d: 17,
      ar: { m: 'ديسمبر', wd: 'الخميس', time: '٦:٠٠ م', title: 'أمانك على السوشيال: إعدادات الخصوصية خطوة بخطوة', place: 'أونلاين' },
      en: { m: 'Dec', wd: 'Thursday', time: '6:00 pm', title: 'Safe on social media: privacy settings step by step', place: 'Online' } },
    { id: 'e2', type: 'meetup', mode: ['inperson'], d: 22,
      ar: { m: 'ديسمبر', wd: 'الثلاثاء', time: '٥:٠٠ م', title: 'قهوة وقيادة: حكايات بنات من طنطا', place: 'طنطا، المكان يُعلن لاحقًا' },
      en: { m: 'Dec', wd: 'Tuesday', time: '5:00 pm', title: 'Coffee & leadership: stories from Tanta women', place: 'Tanta, venue TBA' } },
    { id: 'e3', type: 'workshop', mode: ['inperson', 'online'], d: 8,
      ar: { m: 'يناير', wd: 'الجمعة', time: '١١:٠٠ ص', title: 'أول CV ليكِ، حتى لو من غير خبرة', place: 'حضوري وأونلاين' },
      en: { m: 'Jan', wd: 'Friday', time: '11:00 am', title: 'Your first CV, even with no experience', place: 'In person & online' } }
  ];
  window.HE_EVENTS = EVENTS;
  const list = $('#evList');
  if (list) {
  let filter = 'all';
  const render = () => {
    const L = window.HE.lang;
    const rows = EVENTS.filter(e => filter === 'all' || e.type === filter || e.mode.includes(filter));
    list.innerHTML = rows.length ? rows.map(e => { const x = e[L]; return `
      <article class="ev">
        <div class="ev-date"><b>${esc(window.HE.num(e.d))}</b><span>${esc(x.m)}</span></div>
        <div class="ev-body">
          <div><span class="chip chip--cream">${esc(T('type')[e.type])}</span></div>
          <h3>${esc(x.title)}</h3>
          <div class="ev-meta">
            <span><svg class="i"><use href="#i-cal"/></svg>${esc(x.wd)}</span>
            <span><svg class="i"><use href="#i-clock"/></svg>${esc(x.time)}</span>
            <span><svg class="i"><use href="#${e.mode.includes('inperson') ? 'i-pin' : 'i-online'}"/></svg>${esc(x.place)}</span>
          </div>
          <div class="ev-actions">
            <button class="btn btn--ev" type="button" data-reg="${esc(e.id)}">${esc(T('register'))}</button>
            <a class="text-link" href="#ev-${esc(e.id)}" data-soon="evDetail">${esc(T('details'))} <svg class="i i-dir"><use href="#i-arrow"/></svg></a>
          </div>
        </div>
      </article>`; }).join('') : `<p class="ev-empty">${esc(T('noEvents'))}</p>`;
  };
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    filter = b.dataset.f;
    $$('.filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }));
  /* Registration sidebar: top/bottom aligned with the first two event cards (desktop only) */
  const promo = $('.ev-promo');
  const alignPromo = () => {
    if (!promo) return;
    promo.style.marginTop = ''; promo.style.height = '';
    if (!matchMedia('(min-width: 961px)').matches) return;
    const cards = list.querySelectorAll('.ev');
    const lt = list.getBoundingClientRect().top, pt = promo.getBoundingClientRect().top;
    const last = cards[Math.min(1, cards.length - 1)];
    const bottom = last ? last.getBoundingClientRect().bottom : list.getBoundingClientRect().bottom;
    promo.style.marginTop = Math.max(0, Math.round(lt - pt)) + 'px';
    promo.style.height = Math.round(bottom - lt) + 'px';
    if (promo.scrollHeight > promo.clientHeight + 1) promo.style.height = '';
  };
  const renderAll = () => { render(); requestAnimationFrame(alignPromo); };
  $$('.filters button').forEach(b => b.addEventListener('click', () => requestAnimationFrame(alignPromo)));
  renderAll();
  window.HE.onChange(renderAll);
  addEventListener('resize', alignPromo);
  if (document.fonts) document.fonts.ready.then(alignPromo);
  addEventListener('load', alignPromo);

  /* ---------- Registration ---------- */
  const reg = $('#regSheet'), form = $('#regForm'), done = $('#regDone'), err = $('#regErr');
  let curEv = null;
  const setRegTitle = () => { if (curEv) { const x = curEv[window.HE.lang]; $('#regEvent').textContent = `${x.title} · ${window.HE.num(curEv.d)} ${x.m}`; } };
  window.HE.onChange(setRegTitle);
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-reg]');
    if (!b) return;
    curEv = EVENTS.find(x => x.id === b.dataset.reg);
    setRegTitle();
    $('#rModeWrap').hidden = curEv.mode.length < 2;
    form.reset(); err.textContent = '';
    form.hidden = false; done.hidden = true;
    openDlg(reg);
  });
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#rName').value.trim(), c = $('#rContact').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || /^\+?[\d\s٠-٩-]{8,}$/.test(c);
    if (!name) { err.textContent = T('errName'); $('#rName').focus(); return; }
    if (!ok) { err.textContent = T('errContact'); $('#rContact').focus(); return; }
    form.hidden = true; done.hidden = false;
    done.querySelector('button').focus();
  });
  }

  const yr = () => { $('#yr').textContent = window.HE.num(new Date().getFullYear()); };
  yr();
  window.HE.onChange(yr);
  /* Sheets: show a divider under the fixed title once content scrolls */
  $$('.sheet-box').forEach(bx => bx.addEventListener('scroll', () => { const h = $('.sheet-head', bx); if (h) h.classList.toggle('is-stuck', bx.scrollTop > 4); }, { passive: true }));
  /* Mobile filter sheets (events, opportunities): open from the "Filters" button */
  $$('[data-fs-open]').forEach(btn => {
    const fs = document.getElementById(btn.getAttribute('aria-controls')); if (!fs) return;
    const badge = $('.pg-fbadge', btn), body = $('.pg-fs-body', fs);
    const active = () => $$('.pg-tabs', body).filter(g => { const f = $('button', g); return f && f.getAttribute('aria-pressed') !== 'true'; }).length
      + $$('.pg-chips button[aria-pressed=true]', body).length;
    const sync = () => { const n = active(); badge.hidden = !n; badge.textContent = window.HE.num(n); };
    const open = () => { fs.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('fs-lock'); setTimeout(() => { const c = $('[data-fs-close]', fs); if (c) c.focus(); }, 60); };
    const close = () => { if (!fs.classList.contains('open')) return; fs.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('fs-lock'); btn.focus(); };
    btn.addEventListener('click', open);
    fs.addEventListener('click', e => {
      if (e.target === fs || e.target.closest('[data-fs-close]')) close();
      else if (e.target.closest('[data-fs-reset]')) { const c = document.getElementById(fs.dataset.fsClear); if (c) c.click(); }
      setTimeout(sync, 0);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', e => { if (e.target.closest('.pg-clear')) setTimeout(sync, 0); });
    window.matchMedia('(min-width:721px)').addEventListener('change', m => { if (m.matches) close(); });
    sync();
  });
}
