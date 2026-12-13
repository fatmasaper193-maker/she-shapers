/* هي Shapes · Team Dashboard app (DEMO frontend).
   Structure follows the approved IA (p.5) and dashboard flows 10–16 (p.9–10):
   Overview · Content management · Moderation · Applications · Notifications ·
   Team & permissions · Activity log, with profile and sign-out apart.
   Later-release items are listed but not built.
   All data is sample data from dashboard-data.js kept in localStorage. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EN = () => window.HE.lang === 'en';
  const tx = (ar, en) => EN() ? en : ar;
  const tr = v => Array.isArray(v) ? (EN() ? v[1] : v[0]) : (v ?? '');
  const N = n => window.HE.num(n);
  const loc = () => EN() ? 'en-GB' : 'ar-EG';
  const fDate = (t, o = { day: 'numeric', month: 'short', year: 'numeric' }) => t ? new Intl.DateTimeFormat(loc(), o).format(new Date(t)) : '';
  const fDT = t => fDate(t, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const ago = t => {
    const m = Math.round((t - Date.now()) / 6e4), rtf = new Intl.RelativeTimeFormat(loc(), { numeric: 'auto' });
    if (Math.abs(m) < 60) return rtf.format(m, 'minute');
    if (Math.abs(m) < 1440) return rtf.format(Math.round(m / 60), 'hour');
    return rtf.format(Math.round(m / 1440), 'day');
  };
  const ic = (n, c = 'i') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const today = () => new Date().toISOString().slice(0, 10);

  let me = window.HETeam.member();
  if (!me) { location.replace('login.html?next=' + encodeURIComponent(location.hash || '#overview')); return; }
  let D = window.HETeam.load();
  const save = () => window.HETeam.save();
  const can = s => window.HETeam.can(me, s);

  /* ---------- Labels ---------- */
  const SEC = {
    overview: { ar: 'نظرة عامة', en: 'Overview', ic: 'grid', p: 1 },
    content: { ar: 'إدارة المحتوى', en: 'Content management', ic: 'edit' },
    moderation: { ar: 'الإشراف', en: 'Moderation', ic: 'shield' },
    applications: { ar: 'الطلبات', en: 'Applications', ic: 'inbox' },
    notifications: { ar: 'الإشعارات', en: 'Notifications', ic: 'bell', p: 1 },
    team: { ar: 'الفريق والصلاحيات', en: 'Team & permissions', ic: 'users', p: 1 },
    activity: { ar: 'سجل النشاط', en: 'Activity log', ic: 'list', p: 1 }
  };
  const LATER = [['المطابقة والأرقام', 'Matching & numbers'], ['التقارير والتحليلات', 'Reports & analytics'], ['مكتبة الوسائط', 'Media library'], ['جدولة المحتوى', 'Content scheduling']];
  const L = {
    st: {
      open: ['التسجيل مفتوح', 'Registration open'], full: ['مكتملة', 'Full'], closed: ['مقفولة', 'Closed'], past: ['انتهت', 'Ended'],
      active: ['نشطة', 'Active'], invited: ['مدعوّة', 'Invited'],
      new: ['جديد', 'New'], review: ['قيد المراجعة', 'In review'], accepted: ['مقبولة', 'Accepted'], declined: ['معتذرين', 'Declined'],
      confirmed: ['مؤكد', 'Confirmed'], waitlist: ['قائمة انتظار', 'Waitlist'],
      pending: ['بانتظار المراجعة', 'Awaiting review'], kept: ['متوافق عليه', 'Kept'], hidden: ['مخفي', 'Hidden'], blocked: ['المستخدمة محظورة', 'User blocked']
    },
    evType: { workshop: ['ورشة', 'Workshop'], meetup: ['لقاء', 'Meetup'] },
    mode: { online: ['أونلاين', 'Online'], inperson: ['حضوري', 'In person'], both: ['حضوري وأونلاين', 'In person & online'] },
    opType: { job: ['وظيفة', 'Job'], training: ['تدريب', 'Training'], grant: ['منحة', 'Grant'] },
    opLoc: { online: ['أونلاين', 'Online'], tanta: ['طنطا', 'Tanta'], cairo: ['القاهرة', 'Cairo'] },
    tag: { remote: ['عن بُعد', 'Remote'], noexp: ['من غير خبرة', 'No experience'], flexible: ['ساعات مرنة', 'Flexible hours'], accessible: ['متاحة لذوات الإعاقة', 'Accessible'] },
    jRole: { member: ['عضوة', 'Member'], mentor: ['مرشدة', 'Mentor'], volunteer: ['متطوعة', 'Volunteer'], partner: ['شريك', 'Partner'] },
    cat: { content: ['تغييرات المحتوى', 'Content changes'], moderation: ['إجراءات الإشراف', 'Moderation actions'], application: ['إجراءات الطلبات', 'Application actions'], team: ['الفريق والصلاحيات', 'Team & permissions'] },
    act: { create: ['أضافت', 'added'], edit: ['عدّلت', 'edited'], keep: ['وافقت على', 'kept'], hide: ['أخفت', 'hid'], block: ['حظرت', 'blocked'], respond: ['ردّت على', 'responded to'], invite: ['دعت', 'invited'], role: ['حدّثت', 'updated'], perms: ['عدّلت', 'changed'] },
    nType: { app: ['طلبات جديدة', 'New applications'], reg: ['تسجيلات الفعاليات', 'Event registrations'], report: ['بوستات متبلّغ عنها', 'Reported posts'], other: ['تحديثات أخرى', 'Other updates'] },
    city: { 'طنطا': 'Tanta', 'القاهرة': 'Cairo', 'المحلة': 'El Mahalla', 'كفر الزيات': 'Kafr El Zayat', 'أونلاين': 'Online' }
  };
  const lb = (grp, k) => tr(L[grp][k]) || k;
  const st = k => `<span class="st st--${esc(k)}">${esc(lb('st', k))}</span>`;
  const AVC = ['', 'av--teal', 'av--coral', 'av--rose', 'av--violet'];
  const av = (name, i = 0) => `<span class="av ${AVC[i % AVC.length]}" aria-hidden="true">${esc(String(name).trim().replace(/^(د\.|أ\.)\s*/, '')[0] || '?')}</span>`;
  const mName = id => { const m = D.team.find(x => x.id === id); return m ? tx(m.name, m.nameEn) : tx('عضوة سابقة', 'Former member'); };
  const mIdx = id => Math.max(0, D.team.findIndex(x => x.id === id));
  const evTitle = id => { const e = D.events.find(x => x.id === id); return e ? tx(e.ar, e.en || e.ar) : id; };
  const isPast = e => new Date(e.date) < new Date();
  const evState = e => isPast(e) ? 'past' : e.status;
  const oppLive = o => o.status === 'active' && (!o.deadline || o.deadline >= today());

  /* ---------- Shared helpers ---------- */
  const log = (cat, act, target, detAr, detEn) => { D.activity.unshift({ id: uid('a'), at: Date.now(), by: me.id, cat, act, target, detAr, detEn }); save(); };
  let toastT;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200); };
  const demoSaved = what => toast(tx(`${what} (تجريبي: اتحفظ في المتصفح ده بس)`, `${what} (demo: saved in this browser only)`));

  /* Modal dialog: no browser confirm()/alert(). */
  let dlgReturn = null;
  const dlg = $('#dlg');
  const closeDlg = () => { dlg.hidden = true; if (dlgReturn) dlgReturn.focus(); };
  const openDlg = ({ title, body, actions }) => {
    dlgReturn = document.activeElement;
    $('#dlgH').textContent = title; $('#dlgB').innerHTML = body;
    const a = $('#dlgA'); a.innerHTML = '';
    actions.forEach(x => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--sm ' + (x.cls || ''); b.textContent = x.label;
      b.addEventListener('click', () => { closeDlg(); if (x.fn) x.fn(); }); a.appendChild(b);
    });
    dlg.hidden = false; (a.lastElementChild || a).focus();
  };
  dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !dlg.hidden) closeDlg();
    if (e.key === 'Escape' && $('#side').classList.contains('open')) toggleSide(false);
    if (e.key === 'Tab' && !dlg.hidden) {
      const f = $$('button,a,input,select,textarea', dlg); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  const pageHead = (title, sub, { p, acts = '' } = {}) => `<div class="ph"><div><h1 tabindex="-1">${title}${p ? `<span class="tag-p" title="${esc(tx('مقترح في المخطط، محتاج تأكيد من الفريق', 'Proposed in the IA, needs team validation'))}">${tx('قسم مقترح', 'Proposed')}</span>` : ''}</h1>${sub ? `<p>${sub}</p>` : ''}</div><span class="sp"></span><div class="acts">${acts}</div></div>`;
  const note = h => `<p class="note">${ic('info')}<span>${h}</span></p>`;
  const tabs = (base, items, cur) => `<nav class="tabs" aria-label="${esc(tx('أقسام فرعية', 'Sub-sections'))}">${items.map(([k, ar, en, n]) => `<a href="#${base}/${k}"${k === cur ? ' aria-current="page"' : ''}>${tx(ar, en)}${n != null ? ` <span class="n">${N(n)}</span>` : ''}</a>`).join('')}</nav>`;
  const empty = h => `<div class="empty"><i class="dia" aria-hidden="true"></i><p>${h}</p></div>`;
  const search = (id, ph, v = '') => `<label class="search">${ic('search')}<span class="sr-only">${ph}</span><input id="${id}" type="search" placeholder="${esc(ph)}" value="${esc(v)}"></label>`;
  const select = (id, label, opts, v) => `<label class="sr-only" for="${id}">${label}</label><select class="sel" id="${id}">${opts.map(([k, t]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  const fld = (id, label, input, { req, hint, full } = {}) => `<div class="fld${full ? ' fld--full' : ''}"><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>${input}${hint ? `<span class="hint">${hint}</span>` : ''}<span class="err" id="${id}-err" hidden></span></div>`;
  const inp = (id, v = '', a = '') => `<input id="${id}" value="${esc(v)}" ${a}>`;
  const sel = (id, opts, v) => `<select id="${id}">${opts.map(([k, t]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  const area = (id, v = '', a = '') => `<textarea id="${id}" ${a}>${esc(v)}</textarea>`;
  const fieldErr = (id, msg) => { const i = $('#' + id), e = $('#' + id + '-err'); if (!i) return; i.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (e) { e.textContent = msg || ''; e.hidden = !msg; } };
  const val = id => ($('#' + id)?.value || '').trim();
  const optsOf = grp => Object.keys(L[grp]).map(k => [k, lb(grp, k)]);

  /* Filters persist per list while the page is open */
  const F = {};
  const fget = (k, d) => (F[k] ?? d);

  /* ---------- Counts ---------- */
  const counts = () => ({
    upcoming: D.events.filter(e => !isPast(e)).length,
    opps: D.opps.filter(oppLive).length,
    apps: D.join.filter(j => j.status === 'new' || j.status === 'review').length + D.regs.filter(r => r.status === 'new').length,
    newApps: D.join.filter(j => j.status === 'new').length + D.regs.filter(r => r.status === 'new').length,
    posts: D.posts.filter(p => p.status === 'pending').length,
    unread: D.notifs.filter(n => !n.read).length
  });

  /* ---------- Chrome: nav, profile, breadcrumb ---------- */
  const renderNav = cur => {
    const c = counts();
    const badge = { moderation: c.posts, applications: c.newApps, notifications: c.unread };
    $('#nav').innerHTML = D.SECTIONS.filter(can).map(s => `<li><a href="#${s}"${s === cur ? ' aria-current="page"' : ''}>${ic(SEC[s].ic)}<span>${tx(SEC[s].ar, SEC[s].en)}</span>${badge[s] ? `<span class="n" aria-label="${esc(N(badge[s]))}">${N(badge[s])}</span>` : ''}</a></li>`).join('');
    $('#later').innerHTML = LATER.map(x => `<li><span class="later" data-tag="${esc(tx('لاحقًا', 'Later'))}">${esc(tr(x))}</span></li>`).join('');
    $('#me').innerHTML = `<a class="who" href="#profile"${cur === 'profile' ? ' aria-current="page"' : ''}>${av(me.name, mIdx(me.id))}<span><b>${esc(tx(me.name, me.nameEn))}</b><small>${esc(tr([D.roles[me.role].ar, D.roles[me.role].en]))}</small></span></a>
      <button type="button" id="signOut">${ic('exit')}<span>${tx('تسجيل الخروج', 'Sign out')}</span></button>`;
    $('#signOut').addEventListener('click', signOut);
    const bell = $('#bell');
    bell.hidden = !can('notifications');
    bell.innerHTML = ic('bell') + (c.unread ? '<span class="dot" aria-hidden="true"></span>' : '');
    bell.setAttribute('aria-label', tx(`الإشعارات (${N(c.unread)} جديدة)`, `Notifications (${c.unread} unread)`));
  };
  const crumb = parts => { $('#crumb').innerHTML = parts.map((p, i) => i < parts.length - 1 ? `<a href="${p[1]}">${esc(p[0])}</a><span aria-hidden="true">/</span>` : `<b>${esc(p[0])}</b>`).join(''); };
  const secName = s => tx(SEC[s].ar, SEC[s].en);

  const signOut = () => openDlg({
    title: tx('تسجيل الخروج؟', 'Sign out?'),
    body: `<p>${tx('هترجعي لصفحة دخول الفريق.', 'You will go back to the team login page.')}</p>`,
    actions: [{ label: tx('إلغاء', 'Cancel'), cls: 'btn--ghost' }, { label: tx('تسجيل الخروج', 'Sign out'), cls: 'btn--plum', fn: () => { window.HETeam.logOut(); location.href = 'login.html'; } }]
  });

  const side = $('#side'), menuBtn = $('#menuBtn');
  const toggleSide = open => { side.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); if (open) side.querySelector('a')?.focus(); };
  menuBtn.addEventListener('click', () => toggleSide(!side.classList.contains('open')));
  side.addEventListener('click', e => { if (e.target.closest('a')) toggleSide(false); });

  $('#resetDemo').addEventListener('click', () => openDlg({
    title: tx('ترجّعي البيانات التجريبية؟', 'Reset demo data?'),
    body: `<p>${tx('كل التعديلات اللي عملتيها في المتصفح ده هتتمسح، والبيانات الوهمية الأصلية هترجع.', 'All changes made in this browser will be cleared and the original sample data restored.')}</p>`,
    actions: [{ label: tx('إلغاء', 'Cancel'), cls: 'btn--ghost' }, { label: tx('رجّعيها', 'Reset'), cls: 'btn--plum', fn: () => {
      D = window.HETeam.reset();
      me = D.team.find(m => m.id === me.id) || D.team[0];
      toast(tx('البيانات التجريبية رجعت لأصلها', 'Demo data restored')); render();
    } }]
  }));

  /* =========================================================
     VIEWS
     ========================================================= */

  /* ---------- Overview (Summaries + Recent activity) ---------- */
  const feedItem = a => `<li><span class="fi fi--${a.cat}">${ic({ content: 'edit', moderation: 'shield', application: 'inbox', team: 'users' }[a.cat])}</span>
    <button type="button" class="ft" data-act="${a.id}"><b>${esc(mName(a.by))}</b> ${esc(lb('act', a.act))} «${esc(tr(a.target))}»<small>${esc(lb('cat', a.cat))} · ${esc(ago(a.at))}</small></button></li>`;

  const vOverview = () => {
    const c = counts();
    const tile = (sec, cls, icon, v, ar, en, subAr, subEn) => {
      const inner = `<span class="ic">${ic(icon)}</span><span class="v">${N(v)}</span><span class="l">${tx(ar, en)}</span><small>${tx(subAr, subEn)}</small>`;
      return can(sec.split('/')[0]) ? `<a class="sum ${cls}" href="#${sec}">${inner}</a>` : `<div class="sum ${cls}">${inner}</div>`;
    };
    const up = D.events.filter(e => !isPast(e)).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 3);
    const h = new Date().getHours();
    crumb([[secName('overview')]]);
    return `${pageHead(`${tx(h < 12 ? 'صباح الخير' : 'مساء الخير', h < 12 ? 'Good morning' : 'Good evening')}، <span style="color:var(--violet)">${esc(tx(me.name.split(' ')[0], me.nameEn.split(' ')[0]))}</span>`, tx('ده ملخص اللي بيحصل في هي النهارده.', 'Here is what is happening at هي today.'), { p: 1 })}
      <section aria-label="${esc(tx('الملخصات', 'Summaries'))}" class="sums">
        ${tile('content/events', '', 'cal', c.upcoming, 'فعاليات جاية', 'Upcoming events', 'في الأيام الجاية', 'Coming up')}
        ${tile('content/opps', 'sum--teal', 'brief', c.opps, 'فرص نشطة', 'Active opportunities', 'التقديم مفتوح', 'Open for applications')}
        ${tile('applications/join', 'sum--coral', 'inbox', c.apps, 'طلبات معلّقة', 'Pending applications', 'انضمام + تسجيلات فعاليات', 'Join + event registrations')}
        ${tile('moderation/new', 'sum--violet', 'chat', c.posts, 'بوستات مستنية مراجعة', 'Posts awaiting review', 'جديدة + متبلّغ عنها', 'New + reported')}
      </section>
      <div class="grid-2">
        <section class="card" aria-labelledby="raH">
          <div class="card-h"><h2 id="raH">${tx('آخر النشاط', 'Recent activity')}</h2><span class="sp"></span>${can('activity') ? `<a href="#activity">${tx('السجل كامل', 'Full log')}</a>` : ''}</div>
          <ul class="feed">${D.activity.slice(0, 6).map(feedItem).join('')}</ul>
        </section>
        <section class="card" aria-labelledby="upH">
          <div class="card-h"><h2 id="upH">${tx('أقرب الفعاليات', 'Next events')}</h2><span class="sp"></span>${can('content') ? `<a href="#content/events">${tx('كل الفعاليات', 'All events')}</a>` : ''}</div>
          <ul class="feed">${up.map(e => `<li><span class="fi">${ic('cal')}</span><span class="ft"><b>${esc(tx(e.ar, e.en))}</b><small>${esc(fDT(e.date))} · ${tx(`${N(e.regs)} من ${N(e.cap)} مسجّلة`, `${e.regs} of ${e.cap} registered`)}</small></span>${st(evState(e))}</li>`).join('') || `<li>${tx('مفيش فعاليات جاية.', 'No upcoming events.')}</li>`}</ul>
        </section>
      </div>`;
  };

  /* ---------- Content management (flow 11) ---------- */
  const CTYPES = [['events', 'الفعاليات', 'Events'], ['opps', 'الفرص', 'Opportunities'], ['pages', 'الصفحات', 'Pages']];
  const vContent = (type = 'events', id) => {
    if (!CTYPES.some(c => c[0] === type)) type = 'events';
    const tName = tr(CTYPES.find(c => c[0] === type).slice(1));
    if (id) return contentForm(type, id, tName);
    crumb([[secName('content'), '#content'], [tName]]);
    const q = fget('cq-' + type, ''), f = fget('cf-' + type, 'all');
    let rows = '', filt = '', add = '';
    const match = (...s) => !q || s.join(' ').toLowerCase().includes(q.toLowerCase());
    if (type === 'events') {
      const list = D.events.filter(e => (f === 'all' || evState(e) === f) && match(e.ar, e.en, e.placeAr, e.placeEn)).sort((a, b) => (isPast(a) - isPast(b)) || (isPast(a) ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date)));
      filt = select('cf', tx('الحالة', 'Status'), [['all', tx('كل الحالات', 'All statuses')], ['open', lb('st', 'open')], ['full', lb('st', 'full')], ['closed', lb('st', 'closed')], ['past', lb('st', 'past')]], f);
      add = `<a class="btn btn--sm" href="#content/events/new">${ic('plus')}${tx('فعالية جديدة', 'New event')}</a>`;
      rows = list.length ? `<table class="tbl"><thead><tr><th>${tx('الفعالية', 'Event')}</th><th>${tx('الميعاد', 'Date')}</th><th>${tx('التسجيل', 'Registered')}</th><th>${tx('الحالة', 'Status')}</th><th>${tx('آخر تعديل', 'Last edited')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map(e => `<tr class="rowlink" data-href="#content/events/${e.id}" id="row-${e.id}"><td class="t"><b>${esc(tx(e.ar, e.en || e.ar))}</b><small>${esc(lb('evType', e.type))} · ${esc(lb('mode', e.mode))} · ${esc(tx(e.placeAr, e.placeEn || e.placeAr))}</small></td>
          <td data-l="${esc(tx('الميعاد', 'Date'))}">${esc(fDT(e.date))}</td><td data-l="${esc(tx('التسجيل', 'Registered'))}">${N(e.regs)} / ${N(e.cap)}</td><td data-l="${esc(tx('الحالة', 'Status'))}">${st(evState(e))}</td>
          <td data-l="${esc(tx('آخر تعديل', 'Last edited'))}"><small>${esc(ago(e.updated))} · ${esc(mName(e.by))}</small></td><td class="act"><a class="lnk" href="#content/events/${e.id}">${ic('edit')}${tx('تعديل', 'Edit')}</a></td></tr>`).join('')}</tbody></table>` : empty(tx('مفيش فعاليات بالفلتر ده.', 'No events match this filter.'));
    } else if (type === 'opps') {
      const list = D.opps.filter(o => (f === 'all' || o.type === f) && match(o.ar, o.en, o.orgAr, o.orgEn));
      filt = select('cf', tx('النوع', 'Type'), [['all', tx('كل الأنواع', 'All types')], ...optsOf('opType')], f);
      add = `<a class="btn btn--sm" href="#content/opps/new">${ic('plus')}${tx('فرصة جديدة', 'New opportunity')}</a>`;
      rows = list.length ? `<table class="tbl"><thead><tr><th>${tx('الفرصة', 'Opportunity')}</th><th>${tx('النوع', 'Type')}</th><th>${tx('المكان', 'Location')}</th><th>${tx('آخر ميعاد', 'Deadline')}</th><th>${tx('الحالة', 'Status')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map(o => `<tr class="rowlink" data-href="#content/opps/${o.id}" id="row-${o.id}"><td class="t"><b>${esc(tx(o.ar, o.en || o.ar))}</b><small>${esc(tx(o.orgAr, o.orgEn || o.orgAr))}${o.tags.length ? ' · ' + o.tags.map(t => esc(lb('tag', t))).join('، ') : ''}</small></td>
          <td data-l="${esc(tx('النوع', 'Type'))}">${esc(lb('opType', o.type))}</td><td data-l="${esc(tx('المكان', 'Location'))}">${esc(lb('opLoc', o.loc))}</td>
          <td data-l="${esc(tx('آخر ميعاد', 'Deadline'))}">${o.deadline ? esc(fDate(o.deadline)) : `<small>${tx('مفتوح', 'Rolling')}</small>`}</td><td data-l="${esc(tx('الحالة', 'Status'))}">${st(oppLive(o) ? 'active' : 'closed')}</td>
          <td class="act"><a class="lnk" href="#content/opps/${o.id}">${ic('edit')}${tx('تعديل', 'Edit')}</a></td></tr>`).join('')}</tbody></table>` : empty(tx('مفيش فرص بالفلتر ده.', 'No opportunities match this filter.'));
    } else {
      const list = D.pages.filter(p => match(p.ar, p.en, p.path));
      rows = list.length ? `<table class="tbl"><thead><tr><th>${tx('الصفحة', 'Page')}</th><th>${tx('آخر تعديل', 'Last edited')}</th><th>${tx('بواسطة', 'By')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map(p => `<tr class="rowlink" data-href="#content/pages/${p.id}" id="row-${p.id}"><td class="t"><b>${esc(tx(p.ar, p.en))}</b><small dir="ltr">${esc(p.path)}</small></td><td data-l="${esc(tx('آخر تعديل', 'Last edited'))}">${esc(fDate(p.updated))}</td><td data-l="${esc(tx('بواسطة', 'By'))}">${esc(mName(p.by))}</td>
          <td class="act"><a class="lnk" href="#content/pages/${p.id}">${ic('edit')}${tx('تعديل', 'Edit')}</a></td></tr>`).join('')}</tbody></table>` : empty(tx('مفيش صفحات بالاسم ده.', 'No pages match.'));
    }
    return `${pageHead(secName('content'), tx('اختاري نوع المحتوى، وبعدين ضيفي عنصر جديد أو عدّلي عنصر موجود.', 'Choose a content type, then add a new item or edit an existing one.'), { acts: add })}
      ${tabs('content', CTYPES.map(c => [...c, type === c[0] ? null : null]), type)}
      ${type === 'pages' ? note(tx('الصفحات: عرض وتعديل بس حسب المخطط. نطاق محرر الصفحات لسه محتاج تأكيد الفريق.', 'Pages: list and edit only, as in the IA. The page editor scope still needs team confirmation.')) : ''}
      <div class="toolbar">${search('cq', tx('دوّري بالاسم', 'Search by name'), q)}${filt}</div>
      <div class="tbl-wrap">${rows}</div>`;
  };

  const contentForm = (type, id, tName) => {
    const isNew = id === 'new';
    const list = { events: D.events, opps: D.opps, pages: D.pages }[type];
    const it = isNew ? null : list.find(x => x.id === id);
    if (!isNew && !it) return notFound('#content/' + type);
    if (isNew && type === 'pages') return notFound('#content/pages');
    const title = isNew ? tx(type === 'events' ? 'فعالية جديدة' : 'فرصة جديدة', type === 'events' ? 'New event' : 'New opportunity') : tx(it.ar, it.en || it.ar);
    crumb([[secName('content'), '#content'], [tName, '#content/' + type], [title]]);
    let body = '';
    if (type === 'events') {
      const e = it || { type: 'workshop', mode: 'online', status: 'open', cap: 30, date: '' };
      body = `<div class="form-grid">
        ${fld('fAr', tx('العنوان بالعربي', 'Title (Arabic)'), inp('fAr', e.ar, 'dir="rtl" required'), { req: 1 })}
        ${fld('fEn', tx('العنوان بالإنجليزي', 'Title (English)'), inp('fEn', e.en, 'dir="ltr"'))}
        ${fld('fType', tx('النوع', 'Type'), sel('fType', optsOf('evType'), e.type))}
        ${fld('fMode', tx('الشكل', 'Format'), sel('fMode', optsOf('mode'), e.mode))}
        ${fld('fDate', tx('الميعاد', 'Date & time'), inp('fDate', e.date, 'type="datetime-local" dir="ltr" required'), { req: 1 })}
        ${fld('fCap', tx('عدد الأماكن', 'Capacity'), inp('fCap', e.cap, 'type="number" min="1" dir="ltr"'))}
        ${fld('fPlaceAr', tx('المكان بالعربي', 'Place (Arabic)'), inp('fPlaceAr', e.placeAr, 'dir="rtl"'))}
        ${fld('fPlaceEn', tx('المكان بالإنجليزي', 'Place (English)'), inp('fPlaceEn', e.placeEn, 'dir="ltr"'))}
        ${fld('fStatus', tx('حالة التسجيل', 'Registration status'), sel('fStatus', [['open', lb('st', 'open')], ['full', lb('st', 'full')], ['closed', lb('st', 'closed')]], e.status), { hint: tx('نفس الحالات اللي بتظهر على صفحة الفعالية في الموقع.', 'The same states shown on the public event page.') })}
        ${fld('fSumAr', tx('وصف قصير بالعربي', 'Short description (Arabic)'), area('fSumAr', e.sumAr, 'dir="rtl" rows="3"'), { full: 1 })}
        ${fld('fSumEn', tx('وصف قصير بالإنجليزي', 'Short description (English)'), area('fSumEn', e.sumEn, 'dir="ltr" rows="3"'), { full: 1 })}
      </div>`;
    } else if (type === 'opps') {
      const o = it || { type: 'job', loc: 'online', status: 'active', tags: [] };
      body = `<div class="form-grid">
        ${fld('fAr', tx('العنوان بالعربي', 'Title (Arabic)'), inp('fAr', o.ar, 'dir="rtl" required'), { req: 1 })}
        ${fld('fEn', tx('العنوان بالإنجليزي', 'Title (English)'), inp('fEn', o.en, 'dir="ltr"'))}
        ${fld('fOrgAr', tx('الجهة بالعربي', 'Organisation (Arabic)'), inp('fOrgAr', o.orgAr, 'dir="rtl" required'), { req: 1 })}
        ${fld('fOrgEn', tx('الجهة بالإنجليزي', 'Organisation (English)'), inp('fOrgEn', o.orgEn, 'dir="ltr"'))}
        ${fld('fType', tx('النوع', 'Type'), sel('fType', optsOf('opType'), o.type))}
        ${fld('fLoc', tx('المكان', 'Location'), sel('fLoc', optsOf('opLoc'), o.loc))}
        ${fld('fDl', tx('آخر ميعاد للتقديم', 'Application deadline'), inp('fDl', o.deadline, 'type="date" dir="ltr"'), { hint: tx('سيبيه فاضي لو التقديم مفتوح.', 'Leave empty for rolling applications.') })}
        ${fld('fStatus', tx('الحالة', 'Status'), sel('fStatus', [['active', lb('st', 'active')], ['closed', lb('st', 'closed')]], o.status))}
        <div class="fld fld--full"><span class="fld-l" id="tagsL" style="font-weight:600;font-size:var(--fs-small)">${tx('علامات الفلاتر على الموقع', 'Filter tags on the website')}</span>
          <fieldset aria-labelledby="tagsL">${Object.keys(L.tag).map(t => `<label class="ck"><input type="checkbox" name="tag" value="${t}"${o.tags.includes(t) ? ' checked' : ''}>${esc(lb('tag', t))}</label>`).join('')}</fieldset>
          <span class="hint">${tx('«قريب مني» بيتحسب من المكان.', '“Near me” is worked out from the location.')}</span></div>
        ${fld('fAbAr', tx('الوصف بالعربي', 'Description (Arabic)'), area('fAbAr', o.abAr, 'dir="rtl" rows="3"'), { full: 1 })}
        ${fld('fAbEn', tx('الوصف بالإنجليزي', 'Description (English)'), area('fAbEn', o.abEn, 'dir="ltr" rows="3"'), { full: 1 })}
        ${fld('fUrl', tx('رابط التقديم', 'Application link'), inp('fUrl', o.url, 'type="url" dir="ltr" placeholder="https://"'), { full: 1 })}
      </div>`;
    } else {
      const p = it;
      body = `<div class="form-grid">
        ${fld('fAr', tx('اسم الصفحة بالعربي', 'Page name (Arabic)'), inp('fAr', p.ar, 'dir="rtl" required'), { req: 1 })}
        ${fld('fEn', tx('اسم الصفحة بالإنجليزي', 'Page name (English)'), inp('fEn', p.en, 'dir="ltr"'))}
        ${fld('fIntroAr', tx('مقدمة الصفحة بالعربي', 'Page intro (Arabic)'), area('fIntroAr', p.introAr, 'dir="rtl" rows="3"'), { full: 1 })}
        ${fld('fIntroEn', tx('مقدمة الصفحة بالإنجليزي', 'Page intro (English)'), area('fIntroEn', p.introEn, 'dir="ltr" rows="3"'), { full: 1 })}
        <div class="fld fld--full"><span style="font-weight:600;font-size:var(--fs-small)">${tx('رابط الصفحة', 'Page link')}</span><a class="lnk" href="../${esc(p.path)}" target="_blank" rel="noopener" dir="ltr">${esc(p.path)} ${ic('ext')}</a></div>
      </div>`;
    }
    const meta = it ? `${tx('آخر تعديل', 'Last edited')}: ${esc(ago(it.updated))} · ${esc(mName(it.by))}` : '';
    return `${pageHead(esc(title), isNew ? tx('املي البيانات واحفظي. الحقول اللي عليها * مطلوبة.', 'Fill in the details and save. Fields marked * are required.') : meta)}
      ${note(type === 'events' ? tx('حقول فورم الفعاليات لسه محتاجة تأكيد الفريق. المسودات والجدولة ورفع الصور والحذف مش متأكدة، فمش موجودة هنا.', 'Event form fields still need team confirmation. Drafts, scheduling, image upload and deletion are not confirmed, so they are not included.')
        : tx('المسودات والجدولة ورفع الصور والحذف مش متأكدة في المخطط، فمش موجودة هنا.', 'Drafts, scheduling, image upload and deletion are not confirmed in the IA, so they are not included.'))}
      <form class="card form" id="cForm" novalidate data-type="${type}" data-id="${esc(id)}">${body}
        <div class="form-acts"><button class="btn" type="submit">${ic('check')}${tx('احفظي التغييرات', 'Save changes')}</button><a class="btn btn--ghost" href="#content/${type}">${tx('إلغاء', 'Cancel')}</a><span class="tiny">${tx('تجريبي: بيتحفظ في المتصفح بس', 'Demo: saved in this browser only')}</span></div>
      </form>`;
  };

  const saveContent = form => {
    const type = form.dataset.type, id = form.dataset.id, isNew = id === 'new';
    let ok = true;
    const need = (fid, msg) => { const bad = !val(fid); fieldErr(fid, bad ? msg : ''); if (bad && ok) { $('#' + fid).focus(); ok = false; } };
    need('fAr', tx('اكتبي العنوان بالعربي.', 'Enter the Arabic title.'));
    if (type === 'events') need('fDate', tx('اختاري الميعاد.', 'Choose a date and time.'));
    if (type === 'opps') need('fOrgAr', tx('اكتبي اسم الجهة.', 'Enter the organisation.'));
    if (type === 'opps' && val('fUrl') && !/^https?:\/\/\S+\.\S+/.test(val('fUrl'))) { fieldErr('fUrl', tx('الرابط لازم يبدأ بـ https://', 'The link must start with https://')); if (ok) $('#fUrl').focus(); ok = false; }
    if (!ok) return;
    const list = { events: D.events, opps: D.opps, pages: D.pages }[type];
    let it = isNew ? { id: uid(type === 'events' ? 'e' : 'o'), regs: 0 } : list.find(x => x.id === id);
    const common = { ar: val('fAr'), en: val('fEn'), updated: Date.now(), by: me.id };
    if (type === 'events') Object.assign(it, common, { type: val('fType'), mode: val('fMode'), date: val('fDate'), cap: Math.max(1, +val('fCap') || 1), placeAr: val('fPlaceAr'), placeEn: val('fPlaceEn'), status: val('fStatus'), sumAr: val('fSumAr'), sumEn: val('fSumEn') });
    if (type === 'opps') Object.assign(it, common, { orgAr: val('fOrgAr'), orgEn: val('fOrgEn'), type: val('fType'), loc: val('fLoc'), deadline: val('fDl'), status: val('fStatus'), tags: $$('input[name=tag]:checked').map(x => x.value), abAr: val('fAbAr'), abEn: val('fAbEn'), url: val('fUrl') });
    if (type === 'pages') Object.assign(it, common, { introAr: val('fIntroAr'), introEn: val('fIntroEn') });
    if (isNew) list.unshift(it);
    const kindAr = { events: 'فعالية', opps: 'فرصة', pages: 'صفحة' }[type], kindEn = { events: 'event', opps: 'opportunity', pages: 'page' }[type];
    log('content', isNew ? 'create' : 'edit', [it.ar, it.en || it.ar], isNew ? `إضافة ${kindAr} جديدة.` : `تعديل بيانات ال${kindAr}.`, isNew ? `Added a new ${kindEn}.` : `Edited the ${kindEn} details.`);
    F['cq-' + type] = ''; F['cf-' + type] = 'all';
    flash = it.id;
    demoSaved(isNew ? tx('اتضافت', 'Added') : tx('التغييرات اتحفظت', 'Changes saved'));
    location.hash = '#content/' + type;
  };
  let flash = null;

  /* ---------- Moderation (flow 12) ---------- */
  const postWho = p => p.nick ? tx(p.nick, p.nickEn || p.nick) : tx('مجهولة', 'Anonymous');
  const vModeration = (q = 'new', id) => {
    if (q === 'post' && id) return postReview(id);
    if (!['new', 'reported'].includes(q)) q = 'new';
    const f = fget('mf-' + q, 'pending');
    const qName = q === 'new' ? tx('بوستات جديدة', 'New posts') : tx('بوستات متبلّغ عنها', 'Reported posts');
    crumb([[secName('moderation'), '#moderation'], [qName]]);
    const pend = k => D.posts.filter(p => p.queue === k && p.status === 'pending').length;
    const list = D.posts.filter(p => p.queue === q && (f === 'all' || p.status === f)).sort((a, b) => b.at - a.at);
    return `${pageHead(secName('moderation'), tx('راجعي البوستات الجديدة والبلاغات في المساحة الآمنة، وخدي قرار لكل بوست.', 'Review new posts and reports from the safe space, and decide on each post.'))}
      ${tabs('moderation', [['new', 'بوستات جديدة', 'New posts', pend('new')], ['reported', 'بوستات متبلّغ عنها', 'Reported posts', pend('reported')]], q)}
      <div class="toolbar">${select('mf', tx('الحالة', 'Status'), [['pending', lb('st', 'pending')], ['kept', lb('st', 'kept')], ['hidden', lb('st', 'hidden')], ['blocked', lb('st', 'blocked')], ['all', tx('الكل', 'All')]], f)}</div>
      <div class="tbl-wrap">${list.length ? `<table class="tbl"><thead><tr><th>${tx('البوست', 'Post')}</th><th>${tx('الموضوع', 'Topic')}</th>${q === 'reported' ? `<th>${tx('البلاغات', 'Reports')}</th>` : ''}<th>${tx('الوقت', 'Posted')}</th><th>${tx('الحالة', 'Status')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map(p => `<tr class="rowlink" data-href="#moderation/post/${p.id}"><td class="t"><b>${esc(postWho(p))} · <span dir="ltr">#${esc(p.id)}</span></b><small>${esc(tx(p.ar, p.en).slice(0, 70))}…</small></td>
          <td data-l="${esc(tx('الموضوع', 'Topic'))}">${esc(tx(p.topicAr, p.topicEn))}</td>${q === 'reported' ? `<td data-l="${esc(tx('البلاغات', 'Reports'))}"><span class="st st--closed">${N(p.reports.length)} · ${esc(tx(p.reports[0].rAr, p.reports[0].rEn))}</span></td>` : ''}
          <td data-l="${esc(tx('الوقت', 'Posted'))}">${esc(ago(p.at))}</td><td data-l="${esc(tx('الحالة', 'Status'))}">${st(p.status)}</td>
          <td class="act"><a class="lnk" href="#moderation/post/${p.id}">${ic('shield')}${tx('مراجعة', 'Review')}</a></td></tr>`).join('')}</tbody></table>` : empty(tx('القائمة فاضية. كل البوستات اتراجعت 🎉', 'Queue is clear. Every post has been reviewed 🎉').replace(' 🎉', ''))}</div>`;
  };

  const postReview = id => {
    const p = D.posts.find(x => x.id === id);
    if (!p) return notFound('#moderation');
    const qName = p.queue === 'new' ? tx('بوستات جديدة', 'New posts') : tx('بوستات متبلّغ عنها', 'Reported posts');
    crumb([[secName('moderation'), '#moderation'], [qName, '#moderation/' + p.queue], [tx('مراجعة البوست', 'Post review')]]);
    const nextP = D.posts.find(x => x.queue === p.queue && x.status === 'pending' && x.id !== p.id);
    const done = p.status !== 'pending';
    return `${pageHead(tx('مراجعة البوست', 'Post review') + ` <span dir="ltr" style="color:var(--ink-soft);font-size:.7em">#${esc(p.id)}</span>`, tx('راجعي البوست وسياق البلاغ، وبعدين اختاري القرار.', 'Review the post and the report context, then choose a decision.'))}
      <div class="detail">
        <div style="display:grid;gap:var(--s-5)">
          <section class="card" aria-labelledby="pcH"><div class="card-h"><h2 id="pcH">${tx('محتوى البوست', 'Post content')}</h2><span class="sp"></span>${st(p.status)}</div>
            <blockquote class="quote">${esc(tx(p.ar, p.en))}</blockquote>
            <dl class="kv" style="margin-top:var(--s-4)"><dt>${tx('الكاتبة', 'Author')}</dt><dd>${esc(postWho(p))} <small class="tiny" dir="ltr">(${esc(p.author)})</small></dd>
              <dt>${tx('الموضوع', 'Topic')}</dt><dd>${esc(tx(p.topicAr, p.topicEn))}</dd><dt>${tx('اتنشر', 'Posted')}</dt><dd>${esc(fDT(p.at))}</dd>
              <dt>${tx('القائمة', 'Queue')}</dt><dd>${esc(qName)}</dd></dl>
          </section>
          <section class="card" aria-labelledby="rcH"><div class="card-h"><h2 id="rcH">${tx('سياق البلاغ', 'Report context')}</h2></div>
            ${p.reports.length ? `<ul class="reports">${p.reports.map(r => `<li>${ic('flag')}<span>${esc(tx(r.rAr, r.rEn))}</span><small>${esc(ago(r.at))}</small></li>`).join('')}</ul><p class="tiny" style="margin:10px 0 0">${tx('هوية اللي بلّغت مش بتظهر.', 'The reporter’s identity is not shown.')}</p>` : `<p class="tiny" style="margin:0">${tx('مفيش بلاغات. ده بوست جديد مستني أول مراجعة.', 'No reports. This is a new post awaiting its first review.')}</p>`}
          </section>
        </div>
        <aside class="card" aria-labelledby="dcH" style="display:grid;gap:var(--s-4)">
          <h2 id="dcH">${tx('القرار', 'Decision')}</h2>
          <div class="decide">
            <button class="btn btn--teal" type="button" data-mod="keep" ${p.status === 'kept' ? 'disabled' : ''}>${ic('check')}${tx('إبقاء / موافقة*', 'Keep / approve*')}</button>
            <button class="btn btn--ghost" type="button" data-mod="hide" ${p.status === 'hidden' ? 'disabled' : ''}>${ic('eyeoff')}${tx('إخفاء البوست', 'Hide post')}</button>
            <button class="btn btn--danger" type="button" data-mod="block" ${p.status === 'blocked' ? 'disabled' : ''}>${ic('ban')}${tx('حظر المستخدمة', 'Block user')}</button>
          </div>
          <p class="tiny" style="margin:0">${tx('* الإجراء بالظبط لسه محتاج تأكيد. حالات البوستات وإجراءات الإشراف لسه محتاجة تأكيد الفريق.', '* Exact action to be confirmed. Post statuses and moderation actions still need team confirmation.')}</p>
          ${p.history?.length ? `<div><h3 style="font-size:1rem;margin:0 0 8px">${tx('الإجراءات المسجّلة', 'Recorded actions')}</h3><ul class="history">${p.history.map(h => `<li>${esc(lb('st', h.s))}<small>${esc(mName(h.by))} · ${esc(fDT(h.at))}</small></li>`).join('')}</ul></div>` : ''}
          ${done ? `<div style="display:flex;gap:8px;flex-wrap:wrap">${nextP ? `<a class="btn btn--sm" href="#moderation/post/${nextP.id}">${tx('البوست اللي بعده', 'Next post')}</a>` : ''}<a class="btn btn--sm btn--ghost" href="#moderation/${p.queue}">${tx('رجوع للقائمة', 'Back to queue')}</a></div>` : ''}
        </aside>
      </div>`;
  };

  const moderate = (id, act) => {
    const p = D.posts.find(x => x.id === id);
    const s = { keep: 'kept', hide: 'hidden', block: 'blocked' }[act];
    const apply = () => {
      p.status = s; p.history = [...(p.history || []), { s, by: me.id, at: Date.now() }];
      D.notifs.forEach(n => { if (n.ref === p.id) n.read = true; });
      log('moderation', act, act === 'block' ? [`مستخدمة #${p.author}`, `User #${p.author}`] : [`منشور #${p.id}`, `Post #${p.id}`],
        { keep: 'إبقاء البوست بعد المراجعة.', hide: 'إخفاء البوست من المساحة الآمنة.', block: 'حظر حساب كاتبة البوست وإخفاء البوست.' }[act],
        { keep: 'Kept the post after review.', hide: 'Hid the post from the safe space.', block: "Blocked the post author's account and hid the post." }[act]);
      toast(tx('الإجراء اتسجّل (تجريبي)', 'Action recorded (demo)'));
      render();
    };
    if (act === 'keep') return apply();
    openDlg({
      title: act === 'hide' ? tx('تخفي البوست ده؟', 'Hide this post?') : tx('تحظري المستخدمة دي؟', 'Block this user?'),
      body: `<p>${act === 'hide' ? tx('البوست مش هيظهر في المساحة الآمنة. الإجراء هيتسجل في سجل النشاط.', 'The post will no longer show in the safe space. The action will be recorded in the activity log.') : tx('المستخدمة مش هتقدر تنشر أو ترد، والبوست هيتخفي. الإجراء هيتسجل في سجل النشاط.', 'The user will not be able to post or reply, and the post will be hidden. The action will be recorded in the activity log.')}</p><p class="tiny">${tx('تجريبي: محدش بيتحظر فعلًا.', 'Demo: nobody is actually blocked.')}</p>`,
      actions: [{ label: tx('إلغاء', 'Cancel'), cls: 'btn--ghost' }, { label: act === 'hide' ? tx('إخفاء', 'Hide') : tx('حظر', 'Block'), cls: act === 'block' ? 'btn--danger' : 'btn--plum', fn: apply }]
    });
  };

  /* ---------- Applications (flow 13) ---------- */
  const APP_ST = { join: ['new', 'review', 'accepted', 'declined'], regs: ['new', 'confirmed', 'waitlist', 'declined'] };
  const vApplications = (kind = 'join', id) => {
    if (!['join', 'regs'].includes(kind)) kind = 'join';
    if (id) return submission(kind, id);
    const kName = kind === 'join' ? tx('طلبات الانضمام', 'Join applications') : tx('تسجيلات الفعاليات', 'Event registrations');
    crumb([[secName('applications'), '#applications'], [kName]]);
    const q = fget('aq-' + kind, ''), fs = fget('as-' + kind, 'all'), fk = fget('ak-' + kind, 'all');
    const match = (...s) => !q || s.join(' ').toLowerCase().includes(q.toLowerCase());
    let table;
    if (kind === 'join') {
      const list = D.join.filter(j => (fs === 'all' || j.status === fs) && (fk === 'all' || j.role === fk) && match(j.name, j.contact, j.city)).sort((a, b) => b.at - a.at);
      table = list.length ? `<table class="tbl"><thead><tr><th>${tx('الاسم', 'Name')}</th><th>${tx('الدور', 'Role')}</th><th>${tx('المدينة', 'City')}</th><th>${tx('وصل', 'Received')}</th><th>${tx('الحالة', 'Status')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map(j => `<tr class="rowlink" data-href="#applications/join/${j.id}"><td class="t"><b>${esc(j.name)}</b><small dir="ltr">${esc(j.contact)}</small></td><td data-l="${esc(tx('الدور', 'Role'))}">${esc(lb('jRole', j.role))}</td><td data-l="${esc(tx('المدينة', 'City'))}">${esc(EN() ? (L.city[j.city] || j.city) : j.city)}</td>
          <td data-l="${esc(tx('وصل', 'Received'))}">${esc(ago(j.at))}</td><td data-l="${esc(tx('الحالة', 'Status'))}">${st(j.status)}</td><td class="act"><a class="lnk" href="#applications/join/${j.id}">${tx('فتح', 'Open')}</a></td></tr>`).join('')}</tbody></table>` : empty(tx('مفيش طلبات بالفلتر ده.', 'No applications match this filter.'));
    } else {
      const list = D.regs.filter(r => (fs === 'all' || r.status === fs) && (fk === 'all' || r.ev === fk) && match(r.name, r.contact, evTitle(r.ev))).sort((a, b) => b.at - a.at);
      table = list.length ? `<table class="tbl"><thead><tr><th>${tx('الاسم', 'Name')}</th><th>${tx('الفعالية', 'Event')}</th><th>${tx('وصل', 'Received')}</th><th>${tx('الحالة', 'Status')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map(r => `<tr class="rowlink" data-href="#applications/regs/${r.id}"><td class="t"><b>${esc(r.name)}</b><small dir="ltr">${esc(r.contact)}</small></td><td data-l="${esc(tx('الفعالية', 'Event'))}">${esc(evTitle(r.ev))}</td>
          <td data-l="${esc(tx('وصل', 'Received'))}">${esc(ago(r.at))}</td><td data-l="${esc(tx('الحالة', 'Status'))}">${st(r.status)}</td><td class="act"><a class="lnk" href="#applications/regs/${r.id}">${tx('فتح', 'Open')}</a></td></tr>`).join('')}</tbody></table>` : empty(tx('مفيش تسجيلات بالفلتر ده.', 'No registrations match this filter.'));
    }
    const kOpts = kind === 'join' ? [['all', tx('كل الأدوار', 'All roles')], ...optsOf('jRole')] : [['all', tx('كل الفعاليات', 'All events')], ...D.events.filter(e => D.regs.some(r => r.ev === e.id)).map(e => [e.id, tx(e.ar, e.en)])];
    const nNew = k => (k === 'join' ? D.join : D.regs).filter(x => x.status === 'new').length;
    return `${pageHead(secName('applications'), tx('افتحي أي طلب، راجعي البيانات، وسجّلي الرد.', 'Open a submission, review the information and record a response.'))}
      ${tabs('applications', [['join', 'طلبات الانضمام', 'Join applications', nNew('join')], ['regs', 'تسجيلات الفعاليات', 'Event registrations', nNew('regs')]], kind)}
      <div class="toolbar">${search('aq', tx('دوّري بالاسم أو التواصل', 'Search name or contact'), q)}${select('ak', kind === 'join' ? tx('الدور', 'Role') : tx('الفعالية', 'Event'), kOpts, fk)}${select('as', tx('الحالة', 'Status'), [['all', tx('كل الحالات', 'All statuses')], ...APP_ST[kind].map(s => [s, lb('st', s)])], fs)}</div>
      ${note(tx('الحالات دي مقترحة ولسه محتاجة تأكيد الفريق.', 'These statuses are proposed and still need team confirmation.'))}
      <div class="tbl-wrap">${table}</div>`;
  };

  const submission = (kind, id) => {
    const x = (kind === 'join' ? D.join : D.regs).find(y => y.id === id);
    if (!x) return notFound('#applications/' + kind);
    const kName = kind === 'join' ? tx('طلبات الانضمام', 'Join applications') : tx('تسجيلات الفعاليات', 'Event registrations');
    crumb([[secName('applications'), '#applications'], [kName, '#applications/' + kind], [x.name]]);
    const info = kind === 'join'
      ? `<dt>${tx('الدور', 'Role')}</dt><dd>${esc(lb('jRole', x.role))}</dd><dt>${tx('التواصل', 'Contact')}</dt><dd dir="ltr" style="text-align:start">${esc(x.contact)}</dd><dt>${tx('المدينة', 'City')}</dt><dd>${esc(EN() ? (L.city[x.city] || x.city) : x.city)}</dd><dt>${tx('رسالتها', 'Her message')}</dt><dd>${esc(tx(x.noteAr, x.noteEn)) || `<span class="tiny">${tx('مفيش', 'None')}</span>`}</dd>`
      : `<dt>${tx('الفعالية', 'Event')}</dt><dd>${esc(evTitle(x.ev))}</dd><dt>${tx('الميعاد', 'Date')}</dt><dd>${esc(fDT(D.events.find(e => e.id === x.ev)?.date))}</dd><dt>${tx('التواصل', 'Contact')}</dt><dd dir="ltr" style="text-align:start">${esc(x.contact)}</dd>`;
    return `${pageHead(esc(x.name), `${kind === 'join' ? tx('طلب انضمام', 'Join application') : tx('تسجيل في فعالية', 'Event registration')} · ${esc(fDT(x.at))}`)}
      <div class="detail">
        <section class="card" aria-labelledby="sdH"><div class="card-h"><h2 id="sdH">${tx('تفاصيل الطلب', 'Submission details')}</h2><span class="sp"></span>${st(x.status)}</div>
          <dl class="kv">${info}<dt>${tx('وصل', 'Received')}</dt><dd>${esc(fDT(x.at))}</dd></dl>
          ${x.responses.length ? `<h3 style="font-size:1rem;margin:var(--s-5) 0 8px">${tx('الردود المسجّلة', 'Recorded responses')}</h3><ul class="history">${x.responses.map(r => `<li>${st(r.s)} ${r.note ? esc(r.note) : ''}<small>${esc(mName(r.by))} · ${esc(fDT(r.at))}</small></li>`).join('')}</ul>` : ''}
        </section>
        <form class="card form" id="rForm" data-kind="${kind}" data-id="${esc(x.id)}" novalidate aria-labelledby="rpH">
          <h2 id="rpH">${tx('الرد', 'Respond')}</h2>
          ${fld('rSt', tx('الحالة الجديدة', 'New status'), sel('rSt', APP_ST[kind].map(s => [s, lb('st', s)]), x.status === 'new' ? APP_ST[kind][1] : x.status), { hint: tx('حالات مقترحة.', 'Proposed statuses.') })}
          ${fld('rNote', tx('ملاحظة الرد', 'Response note'), area('rNote', '', 'rows="4"'), { hint: tx('قوالب الردود وقنوات التواصل لسه محتاجة تأكيد. تجريبي: مفيش رسالة بتتبعت.', 'Response templates and channels still need confirmation. Demo: no message is sent.') })}
          <div class="form-acts"><button class="btn" type="submit">${ic('check')}${tx('سجّلي الرد', 'Record response')}</button></div>
        </form>
      </div>`;
  };

  const respond = form => {
    const kind = form.dataset.kind, x = (kind === 'join' ? D.join : D.regs).find(y => y.id === form.dataset.id);
    const s = val('rSt'), n = val('rNote');
    x.status = s; x.responses.push({ s, note: n, by: me.id, at: Date.now() });
    D.notifs.forEach(nn => { if (nn.ref === x.id) nn.read = true; });
    log('application', 'respond', [x.name, x.name], `الحالة اتغيرت إلى: ${L.st[s][0]}.`, `Status changed to: ${L.st[s][1]}.`);
    toast(tx('الرد اتسجّل (تجريبي)', 'Response recorded (demo)'));
    render();
  };

  /* ---------- Notifications (flow 14). Never show post text. ---------- */
  const nText = n => {
    if (n.type === 'report') return [tx('بلاغ جديد على بوست في المساحة الآمنة', 'New report on a safe-space post'), `#${n.ref}`];
    if (n.type === 'app') { const j = D.join.find(x => x.id === n.ref); return [tx(`طلب انضمام جديد: ${j ? lb('jRole', j.role) : ''}`, `New join application: ${j ? lb('jRole', j.role) : ''}`), j ? j.name : '']; }
    if (n.type === 'reg') { const r = D.regs.find(x => x.id === n.ref); return [tx('تسجيل جديد في فعالية', 'New event registration'), r ? evTitle(r.ev) : '']; }
    if (n.sec === 'member') { const m = D.team.find(x => x.id === n.ref); return [tx('دعوة عضوة لسه مستنية القبول', 'A member invitation is still pending'), m ? tx(m.name, m.nameEn) : '']; }
    if (n.sec === 'event') return [tx('فعالية اكتمل عددها', 'An event is fully booked'), evTitle(n.ref)];
    if (n.sec === 'request') return [tx('طلب صلاحية دخول للوحة', 'Dashboard access request'), n.ref];
    return [tx('تحديث', 'Update'), ''];
  };
  const nTarget = n => ({ report: ['moderation', '#moderation/post/' + n.ref], app: ['applications', '#applications/join/' + n.ref], reg: ['applications', '#applications/regs/' + n.ref] }[n.type]
    || { member: ['team', '#team/member/' + n.ref], event: ['content', '#content/events/' + n.ref], request: ['team', '#team/members'] }[n.sec] || ['overview', '#overview']);

  const vNotifications = () => {
    crumb([[secName('notifications')]]);
    const f = fget('nf', 'all'), unreadOnly = fget('nu', false);
    const list = D.notifs.filter(n => (f === 'all' || n.type === f) && (!unreadOnly || !n.read)).sort((a, b) => b.at - a.at);
    const ico = { report: 'flag', app: 'inbox', reg: 'cal', other: 'bell' };
    return `${pageHead(secName('notifications'), tx('اختاري إشعار عشان تفتحي العنصر وتتصرفي في القسم بتاعه.', 'Choose a notification to open the related item and act in its section.'), { p: 1, acts: `<button class="btn btn--sm btn--ghost" type="button" id="readAll">${ic('check')}${tx('علّمي الكل كمقروء', 'Mark all as read')}</button>` })}
      <div class="toolbar"><div class="fchips" role="group" aria-label="${esc(tx('نوع الإشعار', 'Notification type'))}">${[['all', tx('الكل', 'All')], ...optsOf('nType')].map(([k, t]) => `<button type="button" class="fchip" data-nf="${k}" aria-pressed="${f === k}">${esc(t)}</button>`).join('')}</div><span class="sp"></span>
        <label class="ck"><input type="checkbox" id="nu"${unreadOnly ? ' checked' : ''}>${tx('غير المقروءة بس', 'Unread only')}</label></div>
      ${note(tx('معاينات الإشعارات مش بتعرض نص البوستات أبدًا. قنوات الإشعارات (إيميل، إلخ) لسه محتاجة تأكيد.', 'Notification previews never show post text. Notification channels (email, etc.) still need confirmation.'))}
      <section class="card">${list.length ? `<ul class="feed">${list.map(n => { const [a, b] = nText(n); return `<li${n.read ? '' : ' style="font-weight:600"'}><span class="fi ${n.type === 'report' ? 'fi--moderation' : n.type === 'other' ? 'fi--team' : 'fi--application'}">${ic(ico[n.type])}</span>
        <button type="button" class="ft" data-notif="${n.id}">${esc(a)}${b ? ` · <span${n.type === 'report' ? ' dir="ltr"' : ''}>${esc(b)}</span>` : ''}<small>${esc(lb('nType', n.type))} · ${esc(ago(n.at))}</small></button>${n.read ? '' : `<span class="st st--new">${tx('جديد', 'New')}</span>`}</li>`; }).join('')}</ul>` : empty(tx('مفيش إشعارات هنا.', 'No notifications here.'))}</section>`;
  };
  const openNotif = id => {
    const n = D.notifs.find(x => x.id === id); n.read = true; save();
    const [sec, href] = nTarget(n);
    if (!can(sec)) { toast(tx('دورك مش بيدّيكي صلاحية على القسم ده.', 'Your role has no access to that section.')); render(); return; }
    location.hash = href;
  };

  /* ---------- Team & permissions (flow 15) ---------- */
  const vTeam = (sub = 'members', id) => {
    if (sub === 'member' && id) return memberView(id);
    if (sub === 'invite') return inviteView();
    if (!['members', 'roles', 'permissions'].includes(sub)) sub = 'members';
    const sName = { members: tx('أعضاء الفريق', 'Team members'), roles: tx('الأدوار', 'Roles'), permissions: tx('الصلاحيات', 'Permissions') }[sub];
    crumb([[secName('team'), '#team'], [sName]]);
    const head = pageHead(secName('team'), tx('اختاري عضوة أو ضيفي واحدة، وحددي دورها والأقسام المسموحة لها.', 'Select or add a member, assign a role and set permitted access.'), { p: 1, acts: `<a class="btn btn--sm" href="#team/invite">${ic('plus')}${tx('إضافة / دعوة عضوة', 'Add / invite member')}</a>` });
    const t = tabs('team', [['members', 'أعضاء الفريق', 'Team members'], ['roles', 'الأدوار', 'Roles'], ['permissions', 'الصلاحيات', 'Permissions']], sub);
    const roleNote = note(tx('الأدوار (مديرة، محررة محتوى، مشرفة مجتمع) أمثلة بس ومش متأكدة. هل الدخول بالدعوة بس؟ لسه محتاج تأكيد.', 'Roles (Admin, Content editor, Moderator) are examples only, not confirmed. Invite-only access is still to be confirmed.'));
    if (sub === 'members') {
      const q = fget('tq', '');
      const list = D.team.filter(m => !q || [m.name, m.nameEn, m.email].join(' ').toLowerCase().includes(q.toLowerCase()));
      return `${head}${t}<div class="toolbar">${search('tq', tx('دوّري بالاسم أو الإيميل', 'Search name or email'), q)}</div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>${tx('العضوة', 'Member')}</th><th>${tx('الدور', 'Role')}</th><th>${tx('الحالة', 'Status')}</th><th>${tx('آخر دخول', 'Last active')}</th><th><span class="sr-only">${tx('إجراء', 'Action')}</span></th></tr></thead><tbody>
        ${list.map((m, i) => `<tr class="rowlink" data-href="#team/member/${m.id}"><td class="t"><span style="display:flex;gap:10px;align-items:center">${av(m.name, mIdx(m.id))}<span><b>${esc(tx(m.name, m.nameEn))}${m.id === me.id ? ` <small>(${tx('إنتِ', 'you')})</small>` : ''}</b><small dir="ltr">${esc(m.email)}</small></span></span></td>
          <td data-l="${esc(tx('الدور', 'Role'))}">${esc(tr([D.roles[m.role].ar, D.roles[m.role].en]))}</td><td data-l="${esc(tx('الحالة', 'Status'))}">${st(m.status)}</td><td data-l="${esc(tx('آخر دخول', 'Last active'))}">${m.last ? esc(ago(m.last)) : '—'}</td>
          <td class="act"><a class="lnk" href="#team/member/${m.id}">${ic('edit')}${tx('تعديل', 'Edit')}</a></td></tr>`).join('')}</tbody></table></div>
        ${D.requests.length ? `<section class="card"><div class="card-h"><h2>${tx('طلبات الصلاحية', 'Access requests')}</h2></div><ul class="feed">${D.requests.map(r => `<li><span class="fi">${ic('mail')}</span><span class="ft"><b>${esc(r.name)}</b> <span dir="ltr">${esc(r.email)}</span><small>${esc(r.why || '')} · ${esc(ago(r.at))}</small></span><a class="lnk" href="#team/invite?n=${encodeURIComponent(r.name)}&e=${encodeURIComponent(r.email)}">${tx('دعوة', 'Invite')}</a></li>`).join('')}</ul></section>` : ''}`;
    }
    if (sub === 'roles') {
      return `${head}${t}${roleNote}<div class="roles">${Object.entries(D.roles).map(([k, r], i) => { const ppl = D.team.filter(m => m.role === k); return `<article class="role" style="background:${['var(--saffron-100)', 'var(--teal-100)', 'var(--coral-100)'][i % 3]}">
        <h3><i class="dia ${['', 'dia--teal', 'dia--coral'][i % 3]}" aria-hidden="true"></i>${esc(tr([r.ar, r.en]))}</h3><p>${esc(tx(r.dAr, r.dEn))}</p>
        <p><b>${tx('الأقسام', 'Sections')}:</b> ${D.perms[k].map(s => esc(secName(s))).join('، ')}</p>
        <div class="ppl" aria-label="${esc(tx(`${N(ppl.length)} عضوات`, `${ppl.length} members`))}">${ppl.map(m => av(m.name, mIdx(m.id))).join('')}<span class="tiny" style="margin-inline-start:16px;align-self:center">${N(ppl.length)} ${tx('عضوات', 'members')}</span></div></article>`; }).join('')}</div>`;
    }
    const roleKeys = Object.keys(D.roles);
    return `${head}${t}${roleNote}
      <form class="form" id="pForm"><div class="tbl-wrap" style="overflow-x:auto"><table class="tbl matrix"><thead><tr><th>${tx('القسم', 'Section')}</th>${roleKeys.map(k => `<th>${esc(tr([D.roles[k].ar, D.roles[k].en]))}</th>`).join('')}</tr></thead><tbody>
        ${D.SECTIONS.map(s => `<tr><td>${esc(secName(s))}</td>${roleKeys.map(k => `<td><input type="checkbox" name="${k}" value="${s}" aria-label="${esc(secName(s) + ' · ' + tr([D.roles[k].ar, D.roles[k].en]))}"${D.perms[k].includes(s) ? ' checked' : ''}${k === 'admin' || s === 'overview' ? ' disabled' : ''}></td>`).join('')}</tr>`).join('')}
      </tbody></table></div>
      <div class="form-acts"><button class="btn" type="submit">${ic('check')}${tx('احفظي التغييرات', 'Save changes')}</button><span class="tiny">${tx('المديرة عندها كل الأقسام، والنظرة العامة متاحة للكل، عشان محدش يتقفل برا اللوحة.', 'Admins keep every section and Overview is open to all, so nobody gets locked out.')}</span></div></form>`;
  };

  const memberView = id => {
    const m = D.team.find(x => x.id === id);
    if (!m) return notFound('#team/members');
    crumb([[secName('team'), '#team'], [tx('أعضاء الفريق', 'Team members'), '#team/members'], [tx(m.name, m.nameEn)]]);
    const acts = D.activity.filter(a => a.by === m.id).slice(0, 5);
    return `${pageHead(esc(tx(m.name, m.nameEn)), `<span dir="ltr">${esc(m.email)}</span>`)}
      <div class="detail">
        <form class="card form" id="mForm" data-id="${m.id}" novalidate aria-labelledby="mfH">
          <div class="prof">${av(m.name, mIdx(m.id))}<div><h2 id="mfH" style="font:700 1.3rem var(--font-display);margin:0">${tx('الدور والصلاحيات', 'Role & access')}</h2><p class="tiny" style="margin:4px 0 0">${tx('انضمت', 'Joined')} ${esc(fDate(m.joined))} · ${st(m.status)}</p></div></div>
          ${fld('mRole', tx('الدور', 'Role'), sel('mRole', Object.entries(D.roles).map(([k, r]) => [k, tr([r.ar, r.en])]), m.role), { hint: m.id === me.id ? tx('مينفعش تغيّري دورك إنتِ.', 'You cannot change your own role.') : '' })}
          <div class="fld"><span style="font-weight:600;font-size:var(--fs-small)">${tx('الأقسام المسموحة بالدور ده', 'Sections this role can access')}</span><p id="mSecs" style="margin:0">${D.perms[m.role].map(s => esc(secName(s))).join('، ')}</p><span class="hint">${tx('بتتغير من تبويب الصلاحيات.', 'Change these in the Permissions tab.')}</span></div>
          <div class="form-acts"><button class="btn" type="submit"${m.id === me.id ? ' disabled' : ''}>${ic('check')}${tx('احفظي التغييرات', 'Save changes')}</button><a class="btn btn--ghost" href="#team/members">${tx('رجوع', 'Back')}</a></div>
        </form>
        <section class="card"><div class="card-h"><h2>${tx('آخر نشاط ليها', 'Her recent activity')}</h2></div>${acts.length ? `<ul class="feed">${acts.map(feedItem).join('')}</ul>` : `<p class="tiny">${tx('مفيش نشاط لسه.', 'No activity yet.')}</p>`}</section>
      </div>`;
  };

  const inviteView = () => {
    crumb([[secName('team'), '#team'], [tx('إضافة / دعوة عضوة', 'Add / invite member')]]);
    const qs = new URLSearchParams((location.hash.split('?')[1]) || '');
    return `${pageHead(tx('إضافة / دعوة عضوة', 'Add / invite member'), tx('العضوة الجديدة هتظهر بحالة «مدعوّة» لحد ما تقبل الدعوة.', 'The new member shows as “Invited” until she accepts.'))}
      ${note(tx('الدعوة «لو مدعومة» حسب المخطط، ولسه محتاجة تأكيد. تجريبي: مفيش إيميل بيتبعت.', 'Inviting is “if supported” in the IA and still needs confirmation. Demo: no email is sent.'))}
      <form class="card form" id="iForm" novalidate><div class="form-grid">
        ${fld('iName', tx('الاسم بالعربي', 'Name (Arabic)'), inp('iName', qs.get('n') || '', 'dir="rtl" required'), { req: 1 })}
        ${fld('iNameEn', tx('الاسم بالإنجليزي', 'Name (English)'), inp('iNameEn', '', 'dir="ltr"'))}
        ${fld('iEmail', tx('الإيميل', 'Email'), inp('iEmail', qs.get('e') || '', 'type="email" dir="ltr" required'), { req: 1 })}
        ${fld('iRole', tx('الدور', 'Role'), sel('iRole', Object.entries(D.roles).map(([k, r]) => [k, tr([r.ar, r.en])]), 'editor'))}
      </div><div class="form-acts"><button class="btn" type="submit">${ic('mail')}${tx('ابعتي الدعوة', 'Send invitation')}</button><a class="btn btn--ghost" href="#team/members">${tx('إلغاء', 'Cancel')}</a><span class="tiny">${tx('تجريبي', 'Demo')}</span></div></form>`;
  };

  /* ---------- Activity log (flow 16) ---------- */
  const vActivity = () => {
    crumb([[secName('activity')]]);
    const fc = fget('lc', 'all'), fu = fget('lu', 'all'), fd1 = fget('ld1', ''), fd2 = fget('ld2', '');
    const list = D.activity.filter(a => (fc === 'all' || a.cat === fc) && (fu === 'all' || a.by === fu)
      && (!fd1 || new Date(a.at) >= new Date(fd1)) && (!fd2 || new Date(a.at) <= new Date(fd2 + 'T23:59'))).sort((a, b) => b.at - a.at);
    return `${pageHead(secName('activity'), tx('تصفحي إجراءات الفريق، وافتحي أي إجراء عشان تشوفي تفاصيله.', 'Browse team actions and open any one to see its details.'), { p: 1 })}
      <div class="toolbar">${select('lc', tx('نوع الإجراء', 'Action type'), [['all', tx('كل الإجراءات', 'All actions')], ...optsOf('cat')], fc)}${select('lu', tx('العضوة', 'Member'), [['all', tx('كل الفريق', 'Whole team')], ...D.team.map(m => [m.id, tx(m.name, m.nameEn)])], fu)}
        <label class="ck" style="padding-block:2px">${tx('من', 'From')} <input type="date" id="ld1" value="${esc(fd1)}" dir="ltr" style="border:0;font:inherit;color:inherit;background:none"></label>
        <label class="ck" style="padding-block:2px">${tx('إلى', 'To')} <input type="date" id="ld2" value="${esc(fd2)}" dir="ltr" style="border:0;font:inherit;color:inherit;background:none"></label>
        ${fc !== 'all' || fu !== 'all' || fd1 || fd2 ? `<button class="lnk" type="button" id="lClear">${tx('مسح الفلاتر', 'Clear filters')}</button>` : ''}</div>
      ${note(tx('الفلاتر (إجراء / عضوة / تاريخ) «لو اتوافق عليها» حسب المخطط. الإجراءات اللي بتتسجل لسه محتاجة تأكيد.', 'Filters (action / user / date) are “if approved” in the IA. Which actions get logged still needs confirmation.'))}
      <div class="tbl-wrap">${list.length ? `<table class="tbl"><thead><tr><th>${tx('الإجراء', 'Action')}</th><th>${tx('النوع', 'Type')}</th><th>${tx('العضوة', 'Member')}</th><th>${tx('الوقت', 'When')}</th><th><span class="sr-only">${tx('تفاصيل', 'Details')}</span></th></tr></thead><tbody>
        ${list.map(a => `<tr class="rowlink" data-act="${a.id}"><td class="t"><b>${esc(lb('act', a.act))} «${esc(tr(a.target))}»</b></td><td data-l="${esc(tx('النوع', 'Type'))}">${esc(lb('cat', a.cat))}</td><td data-l="${esc(tx('العضوة', 'Member'))}">${esc(mName(a.by))}</td><td data-l="${esc(tx('الوقت', 'When'))}">${esc(fDT(a.at))}</td>
          <td class="act"><button class="lnk" type="button" data-act="${a.id}">${tx('التفاصيل', 'Details')}</button></td></tr>`).join('')}</tbody></table>` : empty(tx('مفيش إجراءات بالفلتر ده.', 'No actions match these filters.'))}</div>`;
  };
  const actDetails = id => {
    const a = D.activity.find(x => x.id === id); if (!a) return;
    openDlg({
      title: tx('تفاصيل الإجراء', 'Activity details'),
      body: `<dl class="kv"><dt>${tx('الإجراء', 'Action')}</dt><dd>${esc(lb('act', a.act))} «${esc(tr(a.target))}»</dd><dt>${tx('النوع', 'Type')}</dt><dd>${esc(lb('cat', a.cat))}</dd><dt>${tx('بواسطة', 'By')}</dt><dd>${esc(mName(a.by))}</dd><dt>${tx('الوقت', 'When')}</dt><dd>${esc(fDT(a.at))}</dd><dt>${tx('التفاصيل', 'Details')}</dt><dd>${esc(tx(a.detAr, a.detEn))}</dd></dl>`,
      actions: [{ label: tx('إغلاق', 'Close'), cls: 'btn--plum' }]
    });
  };

  /* ---------- Profile (sits apart from the seven sections) ---------- */
  const vProfile = () => {
    crumb([[tx('الملف الشخصي', 'Profile')]]);
    return `${pageHead(tx('الملف الشخصي', 'Profile'), tx('بيانات حسابك في لوحة الفريق. منفصل تمامًا عن حسابات الزائرات.', 'Your team dashboard account. Completely separate from visitor accounts.'))}
      <section class="card" style="display:grid;gap:var(--s-5)">
        <div class="prof">${av(me.name, mIdx(me.id))}<div><h2 style="font:700 1.5rem var(--font-display);margin:0">${esc(tx(me.name, me.nameEn))}</h2><p class="tiny" style="margin:4px 0 0" dir="ltr">${esc(me.email)}</p></div></div>
        <dl class="kv"><dt>${tx('الدور', 'Role')}</dt><dd>${esc(tr([D.roles[me.role].ar, D.roles[me.role].en]))}</dd><dt>${tx('الأقسام المسموحة', 'Permitted sections')}</dt><dd>${D.perms[me.role].map(s => esc(secName(s))).join('، ')}</dd><dt>${tx('عضوة من', 'Member since')}</dt><dd>${esc(fDate(me.joined))}</dd></dl>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn--ghost btn--sm" type="button" data-lang-toggle>${ic('globe')}${tx('English', 'العربية')}</button><button class="btn btn--plum btn--sm" type="button" id="signOut2">${ic('exit')}${tx('تسجيل الخروج', 'Sign out')}</button></div>
      </section>`;
  };

  const notFound = back => `${pageHead(tx('مش لاقيين العنصر ده', 'Item not found'), tx('ممكن يكون اتشال أو الرابط غلط.', 'It may have been removed or the link is wrong.'))}<p><a class="btn btn--sm" href="${back}">${tx('رجوع', 'Back')}</a></p>`;
  const noAccess = s => { crumb([[secName(s)]]); return `${pageHead(secName(s), '')}<section class="card">${empty(tx('دورك الحالي مش بيدّيكي صلاحية على القسم ده. كلّمي مديرة اللوحة لو محتاجاها.', 'Your current role has no access to this section. Ask a dashboard admin if you need it.'))}</section>`; };

  /* =========================================================
     ROUTER + RENDER
     ========================================================= */
  const VIEWS = { overview: vOverview, content: vContent, moderation: vModeration, applications: vApplications, notifications: vNotifications, team: vTeam, activity: vActivity, profile: vProfile };
  let lastRoute = '';
  const render = (keepFocus) => {
    D = window.HETeam.load();
    me = D.team.find(m => m.id === me.id) || me;
    const raw = (location.hash.slice(1) || 'overview').split('?')[0];
    const [sec, a, b] = raw.split('/');
    const s = VIEWS[sec] ? sec : 'overview';
    renderNav(s);
    const view = $('#view');
    // keep typed values if only the language changed
    const snap = keepFocus ? $$('input,select,textarea', view).filter(x => x.id).map(x => [x.id, x.type === 'checkbox' ? x.checked : x.value]) : [];
    view.innerHTML = (s !== 'profile' && !can(s)) ? noAccess(s) : VIEWS[s](a, b);
    snap.forEach(([id, v]) => { const el = document.getElementById(id); if (el) { if (el.type === 'checkbox') el.checked = v; else el.value = v; } });
    if (raw !== lastRoute && !keepFocus) { (view.querySelector('h1') || view).focus({ preventScroll: true }); window.scrollTo(0, 0); }
    lastRoute = raw;
    if (flash) { const r = document.getElementById('row-' + flash); if (r) { r.style.background = 'var(--saffron-100)'; r.scrollIntoView({ block: 'center' }); } flash = null; }
    const so = $('#signOut2'); if (so) so.addEventListener('click', signOut);
  };

  /* ---------- Event delegation ---------- */
  const view = $('#view');
  view.addEventListener('click', e => {
    const m = e.target.closest('[data-mod]'); if (m) return moderate(location.hash.split('/')[2], m.dataset.mod);
    const n = e.target.closest('[data-notif]'); if (n) return openNotif(n.dataset.notif);
    const a = e.target.closest('[data-act]'); if (a) return actDetails(a.dataset.act);
    const nf = e.target.closest('[data-nf]'); if (nf) { F.nf = nf.dataset.nf; return render(); }
    if (e.target.closest('#readAll')) { D.notifs.forEach(x => x.read = true); save(); toast(tx('كل الإشعارات اتعلّمت كمقروءة', 'All notifications marked as read')); return render(); }
    if (e.target.closest('#lClear')) { ['lc', 'lu', 'ld1', 'ld2'].forEach(k => delete F[k]); return render(); }
    const row = e.target.closest('tr.rowlink[data-href]');
    if (row && !e.target.closest('a,button')) location.hash = row.dataset.href;
  });
  view.addEventListener('keydown', e => {
    const row = e.target.closest('tr.rowlink[data-href]');
    if (row && e.key === 'Enter' && e.target === row) location.hash = row.dataset.href;
  });
  let qT;
  view.addEventListener('input', e => {
    const id = e.target.id, sec = location.hash.slice(1).split('/');
    const key = { cq: 'cq-' + (sec[1] || 'events'), aq: 'aq-' + (sec[1] || 'join'), tq: 'tq' }[id];
    if (!key) return;
    F[key] = e.target.value; clearTimeout(qT);
    qT = setTimeout(() => { const pos = e.target.selectionStart; render(true); const el = document.getElementById(id); el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} }, 180);
  });
  view.addEventListener('change', e => {
    const id = e.target.id, sec = location.hash.slice(1).split('/');
    const key = { cf: 'cf-' + (sec[1] || 'events'), mf: 'mf-' + (sec[1] || 'new'), as: 'as-' + (sec[1] || 'join'), ak: 'ak-' + (sec[1] || 'join'), lc: 'lc', lu: 'lu', ld1: 'ld1', ld2: 'ld2', nu: 'nu' }[id];
    if (key) { F[key] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; render(true); document.getElementById(id)?.focus(); return; }
    if (id === 'mRole') { const r = e.target.value; $('#mSecs').textContent = D.perms[r].map(secName).join('، '); }
  });
  view.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    if (f.id === 'cForm') return saveContent(f);
    if (f.id === 'rForm') return respond(f);
    if (f.id === 'pForm') {
      Object.keys(D.roles).forEach(k => { if (k === 'admin') return; D.perms[k] = D.SECTIONS.filter(s => s === 'overview' || $(`input[name="${k}"][value="${s}"]`, f).checked); });
      log('team', 'perms', ['صلاحيات الأدوار', 'Role permissions'], 'تحديث الأقسام المسموحة لكل دور.', 'Updated the sections each role can access.');
      demoSaved(tx('الصلاحيات اتحفظت', 'Permissions saved')); return render();
    }
    if (f.id === 'mForm') {
      const m = D.team.find(x => x.id === f.dataset.id), r = val('mRole');
      if (m.id === me.id) return;
      if (m.role !== r) { const old = m.role; m.role = r; log('team', 'role', [m.name, m.nameEn], `تغيير الدور من ${D.roles[old].ar} إلى ${D.roles[r].ar}.`, `Role changed from ${D.roles[old].en} to ${D.roles[r].en}.`); }
      else save();
      demoSaved(tx('التغييرات اتحفظت', 'Changes saved')); location.hash = '#team/members'; return;
    }
    if (f.id === 'iForm') {
      let ok = true;
      const name = val('iName'), email = val('iEmail').toLowerCase();
      fieldErr('iName', name ? '' : tx('اكتبي الاسم.', 'Enter the name.')); if (!name) { ok = false; $('#iName').focus(); }
      const badEmail = !/^\S+@\S+\.\S+$/.test(email) ? tx('اكتبي إيميل صحيح.', 'Enter a valid email.') : D.team.some(m => m.email === email) ? tx('الإيميل ده موجود في الفريق.', 'This email is already on the team.') : '';
      fieldErr('iEmail', badEmail); if (badEmail && ok) { ok = false; $('#iEmail').focus(); }
      if (!ok) return;
      const m = { id: uid('t'), name, nameEn: val('iNameEn') || name, email, role: val('iRole'), status: 'invited', joined: today(), last: null };
      D.team.push(m); D.requests = D.requests.filter(r => r.email.toLowerCase() !== email);
      log('team', 'invite', [m.name, m.nameEn], `دعوة عضوة جديدة بدور ${D.roles[m.role].ar}.`, `Invited a new member as ${D.roles[m.role].en}.`);
      demoSaved(tx('الدعوة اتسجّلت', 'Invitation recorded')); location.hash = '#team/members';
    }
  });

  window.addEventListener('hashchange', () => render());
  window.HE.onChange(() => render(true));
  window.addEventListener('storage', e => { if (e.key === 'he-team-session' && !e.newValue) location.href = 'login.html'; });
  render();
})();
