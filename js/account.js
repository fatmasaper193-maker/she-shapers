/* هي Shapes · My account (demo auth): profile header, overview, profile + edit,
   saved opportunities, activity, settings. Uses window.HEAuth (main.js) and
   window.HE_EVENT_DATA (events-data.js). Sample content is labelled as such. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const A = window.HEAuth, L = () => window.HE.lang, N = n => window.HE.num(n);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let me = A.user();
  if (!me) { location.replace('login.html?next=' + encodeURIComponent('account.html' + location.hash)); return; }

  const T = {
    ar: {
      status: d => d ? 'حساب تجريبي · نشط' : 'دخول تجريبي · نشط', nick: n => `اسمك في هي: ${n}`, since: d => `عضوة من ${d}`, noBio: 'لسه مفيش نبذة. احكي عن نفسك في سطر.',
      dl: { name: 'الاسم بالكامل', nick: 'الاسم المستعار', bio: 'النبذة', email: 'الإيميل', int: 'الاهتمامات', since: 'عضوة من' }, none: 'مش متحدد',
      ring: p => `ملفك مكتمل ${N(p)}٪`, tipDone: 'ملفك كامل. برافو!', tip: x => `فاضل: ${x}.`,
      parts: { photo: 'صورة', name: 'اسمك', bio: 'نبذة', int: 'اهتماماتك', saved: 'أول فرصة محفوظة' },
      evMine: 'فعالياتك الجاية', evSuggest: 'فعاليات ممكن تعجبك', regTag: 'سجّلتي', regDemo: 'سجّلتي (مثال)', sugTag: 'مقترحة',
      types: { all: 'الكل', job: 'شغل', training: 'تدريب', grant: 'منحة' }, one: { job: 'شغل', training: 'تدريب', grant: 'منحة' }, savedOn: d => `اتحفظت ${d}`, view: 'التفاصيل', remove: 'شيلي من المحفوظات', removed: 'اتشالت من المحفوظات.', undo: 'رجّعيها',
      sampleTag: 'مثال', act: { save: r => `حفظتي فرصة: ${r}`, event: r => `سجّلتي حضورك في: ${r}`, profile: () => 'حدّثتي ملفك الشخصي', password: () => 'غيّرتي كلمة السر', joined: () => 'عملتي حسابك في هي' },
      req: 'الخانة دي مطلوبة.', nickLen: 'الاسم المستعار من ٣ لـ ٢٤ حرف.', nameLen: 'اكتبي اسمك (حرفين على الأقل).', emailBad: 'اكتبي إيميل صحيح.', nickTaken: 'الاسم المستعار ده مستخدم.',
      emailTaken: 'فيه حساب تاني بالإيميل ده.', savedOk: 'اتحفظت التغييرات.', wrongPw: 'كلمة السر الحالية مش صح.', pwLen: 'كلمة السر لازم تكون ٨ حروف على الأقل، وفيها حروف وأرقام.', pwMatch: 'كلمتين السر مش زي بعض.', pwOk: 'كلمة السر اتغيرت.',
      imgBad: 'اختاري صورة (JPG أو PNG).', ints: { training: 'تدريبات', jobs: 'شغل', grants: 'منح', safety: 'الأمان الرقمي', events: 'فعاليات ولقاءات', stories: 'قصص ملهمة' }, show: 'إظهار كلمة السر', hide: 'إخفاء كلمة السر', color: 'لون'
    },
    en: {
      status: d => d ? 'Demo account · Active' : 'Demo sign-in · Active', nick: n => `Your name on هي: ${n}`, since: d => `Member since ${d}`, noBio: 'No bio yet. Tell us about yourself in one line.',
      dl: { name: 'Full name', nick: 'Nickname', bio: 'Bio', email: 'Email', int: 'Interests', since: 'Member since' }, none: 'Not set',
      ring: p => `Profile ${p}% complete`, tipDone: 'Your profile is complete. Well done!', tip: x => `Still missing: ${x}.`,
      parts: { photo: 'a photo', name: 'your name', bio: 'a bio', int: 'your interests', saved: 'a first saved opportunity' },
      evMine: 'Your upcoming events', evSuggest: 'Events you might like', regTag: 'Registered', regDemo: 'Registered (sample)', sugTag: 'Suggested',
      types: { all: 'All', job: 'Jobs', training: 'Trainings', grant: 'Grants' }, one: { job: 'Job', training: 'Training', grant: 'Grant' }, savedOn: d => `Saved ${d}`, view: 'Details', remove: 'Remove from saved', removed: 'Removed from saved.', undo: 'Undo',
      sampleTag: 'Sample', act: { save: r => `Saved an opportunity: ${r}`, event: r => `Registered to attend: ${r}`, profile: () => 'Updated your profile', password: () => 'Changed your password', joined: () => 'Created your هي account' },
      req: 'This field is required.', nickLen: 'Nickname must be 3 to 24 characters.', nameLen: 'Please enter your name (at least 2 letters).', emailBad: 'Please enter a valid email.', nickTaken: 'This nickname is taken.',
      emailTaken: 'Another account uses this email.', savedOk: 'Changes saved.', wrongPw: 'Current password is incorrect.', pwLen: 'Password must be at least 8 characters with letters and numbers.', pwMatch: "Passwords don't match.", pwOk: 'Password updated.',
      imgBad: 'Please choose an image (JPG or PNG).', ints: { training: 'Trainings', jobs: 'Jobs', grants: 'Grants', safety: 'Digital safety', events: 'Events & meetups', stories: 'Inspiring stories' }, show: 'Show password', hide: 'Hide password', color: 'Colour'
    }
  };
  const t = () => T[L()];
  /* Sample opportunities (same ids as opportunities.js) */
  const OPP = {
    o1: ['job', 'مساعدة خدمة عملاء (بدوام جزئي)', 'متجر إلكتروني (مثال)', 'Customer support assistant (part-time)', 'Online store (sample)'],
    o2: ['training', 'أساسيات التصميم الجرافيكي', 'أكاديمية تصميم (مثال)', 'Graphic design basics', 'Design academy (sample)'],
    o3: ['grant', 'منحة صغيرة لمشروع من البيت', 'مبادرة ريادة (مثال)', 'Small grant for a home business', 'Entrepreneurship initiative (sample)'],
    o4: ['job', 'مدخلة بيانات', 'مكتب محاسبة (مثال)', 'Data entry clerk', 'Accounting office (sample)'],
    o5: ['training', 'كتابة السيرة الذاتية والمقابلات', 'مركز شباب (مثال)', 'CV writing and interviews', 'Youth centre (sample)'],
    o6: ['job', 'كاتبة محتوى سوشيال ميديا', 'وكالة تسويق (مثال)', 'Social media content writer', 'Marketing agency (sample)'],
    o7: ['grant', 'منحة كورسات برمجة أونلاين', 'منصة تعليمية (مثال)', 'Online coding course grant', 'Learning platform (sample)'],
    o8: ['training', 'التصوير بالموبايل للمشاريع', 'استوديو إبداعي (مثال)', 'Phone photography for small businesses', 'Creative studio (sample)']
  };
  const opp = id => { const o = OPP[id]; return o && { id, type: o[0], t: L() === 'ar' ? o[1] : o[3], org: L() === 'ar' ? o[2] : o[4] }; };
  const ED = window.HE_EVENT_DATA;
  const ev = id => ED && ED.D.find(e => e.id === id);
  const loc = () => (L() === 'ar' ? 'ar-EG' : 'en-GB');
  const rel = ts => {
    const d = Math.round((ts - Date.now()) / 864e5);
    if (Math.abs(d) > 30) return new Intl.DateTimeFormat(loc(), { day: 'numeric', month: 'long' }).format(new Date(ts));
    const rtf = new Intl.RelativeTimeFormat(loc(), { numeric: 'auto' });
    if (d === 0) { const h = Math.round((ts - Date.now()) / 36e5); return h === 0 ? rtf.format(0, 'minute') : rtf.format(h, 'hour'); }
    return rtf.format(d, 'day');
  };
  const err = (id, m) => { const e = $(`#${id}E`), i = $(`#${id}`); e.textContent = m || ''; e.hidden = !m; m ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return !m; };
  const pwOk = v => v.length >= 8 && /[A-Za-z؀-ۿ]/.test(v) && /\d/.test(v);
  const SW = ['#FFB703', '#FF9CBB', '#2EC4B6', '#B04AA8', '#7B3FA8'];
  const INTS = ['training', 'jobs', 'grants', 'safety', 'events', 'stories'];
  const sample = () => (me.demo ? ` <span class="acx-tag">${esc(t().sampleTag)}</span>` : '');

  /* ---------- completion (visual demo) ---------- */
  const completion = () => {
    const parts = { photo: !!me.avatar, name: !!(me.name && me.name.trim()), bio: !!(me.bio && me.bio.trim()), int: (me.interests || []).length > 0, saved: (me.saved || []).length > 0 };
    const keys = Object.keys(parts), done = keys.filter(k => parts[k]);
    return { pct: Math.round(done.length / keys.length * 100), missing: keys.filter(k => !parts[k]) };
  };
  const ring = pct => {
    const r = 34, c = 2 * Math.PI * r;
    return `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="${r}" class="rg-bg"/><circle cx="40" cy="40" r="${r}" class="rg-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg><b>${N(pct)}<small>٪</small></b><span class="sr-only">${esc(t().ring(pct))}</span>`;
  };

  /* ---------- header ---------- */
  const head = () => {
    $('#accAv').innerHTML = A.avatar(me, 'acx-av-in');
    $('#accName').textContent = A.name(me);
    const bio = A.bio(me); $('#accBio').textContent = bio || t().noBio; $('#accBio').classList.toggle('is-empty', !bio);
    $('#accStatus').textContent = t().status(!!me.demo);
    $('#accNick').innerHTML = t().nick(`<bdi>${esc(me.nick)}</bdi>`);
    $('#accMail').textContent = me.email;
    $('#accSince').textContent = t().since(new Intl.DateTimeFormat(loc(), { month: 'long', year: 'numeric' }).format(new Date(me.created)));
    $('#accDemo').hidden = !me.demo; $('#accLocal').hidden = !!me.demo;
    const n = (me.saved || []).filter(id => OPP[id]).length;
    $('#navSaved').textContent = n ? N(n) : ''; $('#navSaved').hidden = !n;
  };

  /* ---------- overview ---------- */
  const upcoming = () => {
    if (!ED) return { mine: false, list: [] };
    const now = Date.now();
    const mine = (me.events || []).map(ev).filter(e => e && !e.past && e.date > now).sort((a, b) => a.date - b.date);
    if (mine.length) return { mine: true, list: mine.slice(0, 2) };
    return { mine: false, list: ED.D.filter(e => !e.past && e.status === 'open' && e.date > now).slice(0, 2) };
  };
  const savedItems = () => (me.saved || []).map(opp).filter(Boolean);
  const actText = a => {
    const f = t().act[a.type]; if (!f) return '';
    if (a.type === 'save') { const o = opp(a.ref); return o ? f(`<a href="opportunities.html?open=${esc(a.ref)}">${esc(o.t)}</a>`) : f('—'); }
    if (a.type === 'event') { const e = ev(a.ref); return e ? f(`<a href="event.html?id=${esc(a.ref)}">${esc(e[L()].t)}</a>`) : f('—'); }
    return esc(f());
  };
  const AIC = { save: 'i-bookmark', event: 'i-cal', profile: 'i-user', password: 'i-lock', joined: 'i-star' };
  const tl = list => list.map(a => `<li class="acx-tl-${esc(a.type)}"><span class="acx-tl-ic"><svg class="i"><use href="#${AIC[a.type] || 'i-info'}"/></svg></span><div><p>${actText(a)}${sample()}</p><time datetime="${new Date(a.at).toISOString()}">${esc(rel(a.at))}</time></div></li>`).join('');

  const overview = () => {
    const c = completion();
    $('#ovRing').innerHTML = ring(c.pct);
    $('#ovTip').textContent = c.missing.length ? t().tip(c.missing.map(k => t().parts[k]).join(L() === 'ar' ? '، ' : ', ')) : t().tipDone;
    $('#ovTipLink').hidden = !c.missing.length;
    const sv = savedItems(), up = upcoming();
    $('#ovSaved').textContent = N(sv.length);
    $('#ovEvents').textContent = N(up.mine ? (me.events || []).map(ev).filter(e => e && !e.past && e.date > Date.now()).length : 0);
    $('#ovSavedList').innerHTML = sv.slice(0, 3).map(o => `<li><span class="acx-type acx-type--${o.type}">${esc(t().one[o.type])}</span><a href="opportunities.html?open=${o.id}">${esc(o.t)}</a><small>${esc(o.org)}</small></li>`).join('');
    $('#ovSavedEmpty').hidden = sv.length > 0;
    $('#ovEvH').textContent = up.mine ? t().evMine : t().evSuggest;
    $('#ovEvList').innerHTML = up.list.map(e => {
      const d = e.date, x = e[L()];
      const tag = up.mine ? (me.demo ? t().regDemo : t().regTag) : t().sugTag;
      return `<li><a href="event.html?id=${e.id}"><span class="acx-date"><b>${esc(ED.fmt(d, { day: 'numeric' }))}</b><small>${esc(ED.fmt(d, { month: 'short' }))}</small></span>
        <span class="acx-ev-t"><strong>${esc(x.t)}</strong><small>${esc(ED.fmt(d, { weekday: 'long' }))} · ${esc(ED.fmt(d, { hour: 'numeric', minute: '2-digit' }))} · ${esc(ED.modeTxt(e))}</small></span>
        <span class="acx-tag${up.mine ? ' acx-tag--ok' : ''}">${esc(tag)}</span></a></li>`;
    }).join('');
    $('#ovAct').innerHTML = tl((me.activity || []).slice(0, 4));
  };

  /* ---------- profile ---------- */
  const profileView = () => {
    const ints = (me.interests || []).map(k => t().ints[k]).filter(Boolean);
    const rows = [['name', A.name(me)], ['nick', me.nick], ['bio', A.bio(me)], ['email', me.email], ['int', ints.join(L() === 'ar' ? '، ' : ', ')]];
    $('#prDl').innerHTML = rows.map(([k, v]) => `<div><dt>${esc(t().dl[k])}</dt><dd${k === 'email' ? ' dir="ltr"' : ''}${v ? '' : ' class="is-empty"'}>${esc(v || t().none)}</dd></div>`).join('');
  };
  let draft = {};
  const drawAv = () => { $('#pAvPrev').innerHTML = A.avatar(Object.assign({}, me, draft, { name: $('#pName').value || me.name }), 'acx-av-in'); };
  const fillForm = () => {
    draft = { avatar: me.avatar || null, color: me.color || SW[0] };
    $('#pName').value = A.name(me); $('#pNick').value = me.nick; $('#pBio').value = A.bio(me); $('#pEmail').value = me.email;
    $('#pBioN').textContent = N($('#pBio').value.length);
    $('#pSw').innerHTML = SW.map(c => `<button type="button" role="radio" aria-checked="${draft.color === c}" style="--sw:${c}" data-sw="${c}" aria-label="${esc(t().color)} ${c}"></button>`).join('');
    $('#pInt').innerHTML = INTS.map(k => `<button type="button" data-int="${k}" aria-pressed="${(me.interests || []).includes(k)}">${esc(t().ints[k])}</button>`).join('');
    ['pName', 'pNick', 'pEmail'].forEach(id => err(id, '')); $('#prOk').textContent = '';
    drawAv();
  };
  $('#pBio').addEventListener('input', () => { $('#pBioN').textContent = N($('#pBio').value.length); });
  $('#pName').addEventListener('input', drawAv);
  $('#pSw').addEventListener('click', e => { const b = e.target.closest('[data-sw]'); if (!b) return; draft.color = b.dataset.sw; draft.avatar = null; $$('[data-sw]').forEach(x => x.setAttribute('aria-checked', x === b)); drawAv(); });
  $('#pInt').addEventListener('click', e => { const b = e.target.closest('[data-int]'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  $('#pAvClear').addEventListener('click', () => { draft.avatar = null; drawAv(); });
  $('#pAvFile').addEventListener('change', e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!/^image\//.test(f.type)) { window.HEUI.say(t().imgBad); return; }
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {  /* resize to a small square so it fits in localStorage */
      const s = 200, cv = document.createElement('canvas'); cv.width = cv.height = s;
      const m = Math.min(img.width, img.height);
      cv.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
      draft.avatar = cv.toDataURL('image/jpeg', 0.82); URL.revokeObjectURL(url); drawAv();
    };
    img.onerror = () => { URL.revokeObjectURL(url); window.HEUI.say(t().imgBad); };
    img.src = url;
  });
  $('#prForm').addEventListener('submit', e => {
    e.preventDefault(); $('#prOk').textContent = '';
    const name = $('#pName').value.trim(), nick = $('#pNick').value.trim(), email = $('#pEmail').value.trim().toLowerCase();
    const a = err('pName', !name ? t().req : (name.length < 2 ? t().nameLen : ''));
    const b = err('pNick', !nick ? t().req : (nick.length < 3 ? t().nickLen : ''));
    const c = err('pEmail', !email ? t().req : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? t().emailBad : ''));
    if (!a || !b || !c) { $('[aria-invalid=true]', e.target).focus(); return; }
    const other = A.find(nick);
    if (other && other.email !== me.email) { err('pNick', t().nickTaken); return; }
    const bio = $('#pBio').value.trim();
    const changes = { nick, email, interests: $$('[data-int][aria-pressed=true]').map(x => x.dataset.int), avatar: draft.avatar, color: draft.color };
    /* The demo record keeps a bilingual name/bio; edits replace the version for the current language */
    if (me.nameEn && L() === 'en') changes.nameEn = name; else changes.name = name;
    if (me.bioEn && L() === 'en') changes.bioEn = bio; else changes.bio = bio;
    const r = A.update(me, changes);
    if (r.error) { err('pEmail', t().emailTaken); return; }
    me = A.user(); A.log(me, 'profile'); render(); if (A.refreshHeader) A.refreshHeader();
    window.HEUI.say(t().savedOk);
    location.hash = '#profile';
  });

  $('#pwForm').addEventListener('submit', async e => {
    e.preventDefault(); $('#pwOk').textContent = '';
    const c = $('#cPw').value, n = $('#nPw').value, n2 = $('#nPw2').value;
    const a = err('cPw', c ? '' : t().req), b = err('nPw', !n ? t().req : (!pwOk(n) ? t().pwLen : '')), d = err('nPw2', !n2 ? t().req : (n2 !== n ? t().pwMatch : ''));
    if (!a || !b || !d) return;
    if (!(await A.checkPassword(me, c))) { err('cPw', t().wrongPw); $('#cPw').focus(); return; }
    await A.setPassword(me, n); A.log(me, 'password'); e.target.reset(); $('#pwOk').textContent = t().pwOk;
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-eye]'); if (!b) return;
    const i = $('#' + b.dataset.eye), on = i.type === 'password';
    i.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? t().hide : t().show);
  });

  /* ---------- saved ---------- */
  let svType = 'all', lastRemoved = null;
  const saved = () => {
    const all = savedItems();
    const types = ['all', ...['job', 'training', 'grant'].filter(k => all.some(o => o.type === k))];
    if (!types.includes(svType)) svType = 'all';
    $('#svTabs').innerHTML = all.length ? types.map(k => `<button type="button" data-svt="${k}" aria-pressed="${svType === k}">${esc(t().types[k])} <span class="acx-n">${N(k === 'all' ? all.length : all.filter(o => o.type === k).length)}</span></button>`).join('') : '';
    const list = all.filter(o => svType === 'all' || o.type === svType);
    $('#svList').innerHTML = list.map(o => {
      const at = (me.savedAt || {})[o.id];
      return `<li class="acx-sv" data-id="${o.id}">
        <span class="acx-sv-ic acx-type--${o.type}"><svg class="i"><use href="#${o.type === 'job' ? 'i-brief' : o.type === 'grant' ? 'i-star' : 'i-book'}"/></svg></span>
        <div class="acx-sv-main"><span class="acx-type acx-type--${o.type}">${esc(t().one[o.type])}</span><h3><a href="opportunities.html?open=${o.id}">${esc(o.t)}</a></h3><p>${esc(o.org)}</p>
          ${at ? `<small><svg class="i"><use href="#i-bookmark"/></svg>${esc(t().savedOn(rel(at)))}${sample()}</small>` : ''}</div>
        <div class="acx-sv-acts"><a class="btn btn--sm" href="opportunities.html?open=${o.id}">${esc(t().view)} <svg class="i i-dir"><use href="#i-arrow"/></svg></a>
          <button type="button" class="acx-x" data-unsave="${o.id}" aria-label="${esc(t().remove)}: ${esc(o.t)}" title="${esc(t().remove)}"><svg class="i"><use href="#i-x"/></svg></button></div></li>`;
    }).join('');
    $('#svEmpty').hidden = all.length > 0;
  };
  $('#svTabs').addEventListener('click', e => { const b = e.target.closest('[data-svt]'); if (b) { svType = b.dataset.svt; saved(); } });
  $('#svList').addEventListener('click', e => {
    const b = e.target.closest('[data-unsave]'); if (!b) return;
    const id = b.dataset.unsave; lastRemoved = { id, at: (me.savedAt || {})[id], idx: me.saved.indexOf(id) };
    A.update(me, { saved: me.saved.filter(x => x !== id) });
    me = A.user(); render();
    window.HEUI.say(t().removed);
    const first = $('#svList [data-unsave]') || $('#svEmpty a'); if (first) first.focus();
  });

  /* ---------- activity ---------- */
  const activity = () => { const a = me.activity || []; $('#acList').innerHTML = tl(a); $('#acEmpty').hidden = a.length > 0; };

  /* ---------- tabs (hash) ---------- */
  const TABS = ['overview', 'profile', 'saved', 'activity', 'settings'];
  const show = (focus) => {
    const h = (location.hash || '#overview').slice(1), edit = h === 'edit';
    const tab = edit ? 'profile' : (TABS.includes(h) ? h : 'overview');
    $$('.acc-panel').forEach(p => { p.hidden = p.id !== 'p-' + tab; });
    $$('.acc-nav [data-tab]').forEach(a => a.toggleAttribute('aria-current', a.dataset.tab === tab));
    $('#prForm').hidden = !edit; $('#prView').hidden = edit; $('#prEditBtn').hidden = edit;
    if (edit) fillForm();
    if (focus) { const t0 = edit ? $('#pName') : $(`#p-${tab} h2`); if (t0) { t0.setAttribute('tabindex', '-1'); t0.focus({ preventScroll: true }); } }
    if (focus && (edit || matchMedia('(max-width:900px)').matches)) $('.acc-grid').scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  addEventListener('hashchange', () => show(true));

  const render = () => {
    me = A.user(); if (!me) return;
    head(); overview(); profileView(); saved(); activity();
    $$('input[name=lang]').forEach(r => { r.checked = r.value === L(); });
  };
  $$('input[name=lang]').forEach(r => r.addEventListener('change', () => window.HE.setLang(r.value)));
  $('#accDel').addEventListener('click', () => { $('#accDelConfirm').hidden = false; $('#accDelYes').focus(); });
  $('#accDelNo').addEventListener('click', () => { $('#accDelConfirm').hidden = true; });
  $('#accDelYes').addEventListener('click', () => { A.remove(me); location.href = 'index.html'; });

  render(); show(false);
  window.HE.onChange(() => { render(); if (location.hash === '#edit') fillForm(); });
  setTimeout(() => { $('#accLoading').hidden = true; $('#acc').hidden = false; }, 200);
})();
