/* هي Shapes · Opportunities page: search, type tabs, filters, details sheet (sample data). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const L = () => window.HE.lang, N = n => window.HE.num(n);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const say = m => window.HEUI && window.HEUI.say(m);

  const TXT = {
    ar: { job: 'وظيفة', training: 'تدريب', grant: 'منحة', online: 'أونلاين', deadline: 'آخر ميعاد', noDeadline: 'التقديم مفتوح', details: 'التفاصيل والتقديم', save: 'احفظي',
      count: n => n === 1 ? 'فرصة واحدة' : `${N(n)} فرص`, empty: 'مفيش فرص بالفلاتر دي. جرّبي تمسحي فلتر أو اتنين.',
      flags: { remote: 'عن بُعد', noexp: 'من غير خبرة', flex: 'ساعات مرنة', access: 'متاحة لذوات الإعاقة' },
      loc: 'المكان', type: 'النوع', dl: 'آخر ميعاد', hours: 'المدة / الوقت', saveMsg: '', savedMsg: 'اتحفظت في حسابك.', unsavedMsg: 'اتشالت من المحفوظات.', applyMsg: 'ده مثال للتصميم: رابط التقديم هيتضاف مع الفرص الحقيقية.' },
    en: { job: 'Job', training: 'Training', grant: 'Grant', online: 'Online', deadline: 'Deadline', noDeadline: 'Rolling applications', details: 'Details & apply', save: 'Save',
      count: n => n === 1 ? '1 opportunity' : `${n} opportunities`, empty: 'No opportunities match these filters. Try clearing one or two.',
      flags: { remote: 'Remote', noexp: 'No experience needed', flex: 'Flexible hours', access: 'Open to women with disabilities' },
      loc: 'Location', type: 'Type', dl: 'Deadline', hours: 'Duration / time', saveMsg: '', savedMsg: 'Saved to your account.', unsavedMsg: 'Removed from saved.', applyMsg: 'This is a design sample: the application link will be added with real opportunities.' }
  };

  // Sample data. Organisation names are fictional placeholders.
  const D = [
    { id: 'o1', type: 'job', flags: ['remote', 'flex'], loc: 'online', dl: [2027, 1, 15],
      ar: { t: 'مساعدة خدمة عملاء (بدوام جزئي)', org: 'متجر إلكتروني (مثال)', hours: '٤ ساعات يوميًا', about: 'الرد على رسايل العميلات وتنظيم الطلبات من البيت.', req: ['عربي كويس في الكتابة', 'لابتوب أو موبايل ونت ثابت', 'صبر وأسلوب لطيف'] },
      en: { t: 'Customer support assistant (part-time)', org: 'Online store (sample)', hours: '4 hours a day', about: 'Reply to customer messages and organise orders from home.', req: ['Good written Arabic', 'Laptop or phone with stable internet', 'Patience and a friendly tone'] } },
    { id: 'o2', type: 'training', flags: ['noexp', 'remote'], loc: 'online', dl: [2027, 1, 5],
      ar: { t: 'أساسيات التصميم الجرافيكي', org: 'أكاديمية تصميم (مثال)', hours: '٦ أسابيع، مساءً', about: 'تدريب عملي على أدوات التصميم وبناء أول بورتفوليو.', req: ['مش محتاجة خبرة', 'ساعتين في الأسبوع على الأقل', 'كمبيوتر أو لابتوب'] },
      en: { t: 'Graphic design basics', org: 'Design academy (sample)', hours: '6 weeks, evenings', about: 'Hands-on training in design tools and building a first portfolio.', req: ['No experience needed', 'At least 2 hours a week', 'A computer or laptop'] } },
    { id: 'o3', type: 'grant', flags: ['noexp'], loc: 'tanta', dl: [2027, 2, 1],
      ar: { t: 'منحة صغيرة لمشروع من البيت', org: 'مبادرة ريادة (مثال)', hours: 'دعم لمدة ٦ شهور', about: 'تمويل صغير وإرشاد لبنات عندهم فكرة مشروع في الغربية.', req: ['فكرة مشروع واضحة', 'سن ١٨ سنة أو أكتر', 'مقيمة في محافظة الغربية'] },
      en: { t: 'Small grant for a home business', org: 'Entrepreneurship initiative (sample)', hours: '6 months of support', about: 'Small funding and mentoring for girls with a business idea in Gharbia.', req: ['A clear business idea', 'Aged 18 or over', 'Living in Gharbia governorate'] } },
    { id: 'o4', type: 'job', flags: ['access', 'noexp'], loc: 'tanta', dl: [2027, 1, 20],
      ar: { t: 'مدخلة بيانات', org: 'مكتب محاسبة (مثال)', hours: 'دوام كامل', about: 'إدخال ومراجعة بيانات العملاء في مكتب مجهّز ومتاح للكراسي المتحركة.', req: ['استخدام أساسي للكمبيوتر', 'دقة وتنظيم', 'مؤهل متوسط أو أعلى'] },
      en: { t: 'Data entry clerk', org: 'Accounting office (sample)', hours: 'Full-time', about: 'Enter and review client data in a wheelchair-accessible office.', req: ['Basic computer skills', 'Accuracy and organisation', 'Secondary diploma or above'] } },
    { id: 'o5', type: 'training', flags: ['noexp', 'flex'], loc: 'tanta', dl: null,
      ar: { t: 'كتابة السيرة الذاتية والمقابلات', org: 'مركز شباب (مثال)', hours: 'يومين، الصبح', about: 'ورشة عملية تخرجي منها بـ CV جاهز وتمرين على المقابلة.', req: ['مش محتاجة خبرة', 'هاتي أي شهادات عندك'] },
      en: { t: 'CV writing and interviews', org: 'Youth centre (sample)', hours: '2 days, mornings', about: 'A practical workshop: leave with a ready CV and interview practice.', req: ['No experience needed', 'Bring any certificates you have'] } },
    { id: 'o6', type: 'job', flags: ['remote', 'flex', 'access'], loc: 'online', dl: [2027, 2, 10],
      ar: { t: 'كاتبة محتوى سوشيال ميديا', org: 'وكالة تسويق (مثال)', hours: 'حسب المشروع', about: 'كتابة بوستات قصيرة بالعامية لصفحات علامات تجارية محلية.', req: ['كتابة عربي سليمة وخفيفة', 'نماذج من كتابتك لو موجودة'] },
      en: { t: 'Social media content writer', org: 'Marketing agency (sample)', hours: 'Per project', about: 'Write short colloquial posts for local brand pages.', req: ['Clear, light Arabic writing', 'Writing samples if you have them'] } },
    { id: 'o7', type: 'grant', flags: ['remote'], loc: 'online', dl: [2027, 3, 1],
      ar: { t: 'منحة كورسات برمجة أونلاين', org: 'منصة تعليمية (مثال)', hours: '٣ شهور', about: 'اشتراك مجاني في مسار برمجة للمبتدئين مع متابعة أسبوعية.', req: ['التزام ٥ ساعات في الأسبوع', 'إنجليزي أساسي'] },
      en: { t: 'Online coding course grant', org: 'Learning platform (sample)', hours: '3 months', about: 'A free seat on a beginner coding track with weekly check-ins.', req: ['5 hours a week commitment', 'Basic English'] } },
    { id: 'o8', type: 'training', flags: ['access'], loc: 'cairo', dl: [2027, 1, 25],
      ar: { t: 'التصوير بالموبايل للمشاريع', org: 'استوديو إبداعي (مثال)', hours: '٤ مقابلات', about: 'إزاي تصوري منتجاتك بالموبايل بشكل احترافي.', req: ['موبايل بكاميرا كويسة', 'مكان التدريب متاح لذوات الإعاقة'] },
      en: { t: 'Phone photography for small businesses', org: 'Creative studio (sample)', hours: '4 sessions', about: 'Photograph your products professionally with your phone.', req: ['A phone with a decent camera', 'The venue is accessible'] } }
  ];

  const state = { type: 'all', q: '', flags: new Set() };
  const list = $('#oList'), count = $('#oCount'), clear = $('#oClear');
  const LOC = { ar: { online: 'أونلاين', tanta: 'طنطا', cairo: 'القاهرة' }, en: { online: 'Online', tanta: 'Tanta', cairo: 'Cairo' } };
  const fmtDate = d => d ? new Intl.DateTimeFormat(L() === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d[0], d[1] - 1, d[2])) : null;

  const match = o => {
    if (state.type !== 'all' && o.type !== state.type) return false;
    for (const f of state.flags) {
      if (f === 'near') { if (o.loc !== 'tanta') return false; }
      else if (!o.flags.includes(f)) return false;
    }
    if (state.q) {
      const q = state.q.toLowerCase();
      const hay = [o.ar.t, o.ar.org, o.ar.about, o.en.t, o.en.org, o.en.about, TXT.ar[o.type], TXT.en[o.type]].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  const render = () => {
    const t = TXT[L()], rows = D.filter(match);
    count.textContent = t.count(rows.length);
    clear.hidden = state.type === 'all' && !state.flags.size && !state.q;
    list.innerHTML = rows.length ? rows.map(o => {
      const x = o[L()], dl = fmtDate(o.dl);
      const feats = o.flags.map(f => t.flags[f]).join(' · ');
      const on = isSaved(o.id);
      return `<li class="opp" data-t="${o.type}" data-id="${o.id}">
        <div class="opp-top"><span class="opp-type">${esc(t[o.type])}</span>
          <button class="opp-save${on ? ' is-on' : ''}" type="button" data-save aria-pressed="${on}" aria-label="${esc(t.save)}"><svg class="i"><use href="#i-bookmark"/></svg></button></div>
        <h3>${esc(x.t)}</h3>
        <p class="opp-org">${esc(x.org)}</p>
        <ul class="opp-meta">
          <li><svg class="i"><use href="#${o.loc === 'online' ? 'i-online' : 'i-pin'}"/></svg>${esc(LOC[L()][o.loc])}</li>
          <li><svg class="i"><use href="#i-cal"/></svg>${dl ? `${esc(t.deadline)}: ${esc(dl)}` : esc(t.noDeadline)}</li>
        </ul>
        ${feats ? `<p class="opp-feats">${esc(feats)}</p>` : ''}
        <button class="btn btn--sm opp-cta" type="button" data-open="${o.id}">${esc(t.details)} <svg class="i i-dir"><use href="#i-arrow"/></svg></button>
      </li>`;
    }).join('') : `<li class="pg-empty">${esc(t.empty)}</li>`;
  };

  const press = (group, btn) => $$('button', group).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  $('#oType').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.type = b.dataset.v; press($('#oType'), b); render(); });
  $('#oFlags').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    on ? state.flags.add(b.dataset.f) : state.flags.delete(b.dataset.f);
    render();
  });
  let qT; $('#oQ').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { state.q = e.target.value.trim(); render(); }, 120); });
  clear.addEventListener('click', () => {
    state.type = 'all'; state.q = ''; state.flags.clear(); $('#oQ').value = '';
    press($('#oType'), $('#oType button')); $$('#oFlags button').forEach(b => b.setAttribute('aria-pressed', 'false')); render();
  });

  /* Details sheet */
  const sheet = $('#oSheet'); let cur = null;
  const fill = () => {
    if (!cur) return;
    const t = TXT[L()], x = cur[L()], dl = fmtDate(cur.dl);
    $('#oS-type').textContent = t[cur.type];
    $('#oS-h').textContent = x.t; $('#oS-org').textContent = x.org;
    $('#oS-facts').innerHTML = [[t.loc, LOC[L()][cur.loc]], [t.dl, dl || t.noDeadline], [t.hours, x.hours]]
      .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('') +
      (cur.flags.length ? `<div class="wide"><dt>${L() === 'ar' ? 'مناسبة لـ' : 'Good for'}</dt><dd>${esc(cur.flags.map(f => t.flags[f]).join(' · '))}</dd></div>` : '');
    $('#oS-about').textContent = x.about;
    $('#oS-req').innerHTML = x.req.map(r => `<li>${esc(r)}</li>`).join('');
    $('#oS-save').classList.toggle('is-on', isSaved(cur.id));
  };
  /* Save needs an account: logged out -> login, then back here to finish the save. */
  const A = window.HEAuth;
  const isSaved = id => { const u = A && A.user(); return !!(u && (u.saved || []).includes(id)); };
  const doSave = id => {
    const u = A && A.user();
    if (!u) { location.href = 'login.html?next=' + encodeURIComponent('opportunities.html?save=' + id); return; }
    const was = !A.toggleSave(u, id);
    say(was ? TXT[L()].unsavedMsg : TXT[L()].savedMsg); render(); fill();
  };
  list.addEventListener('click', e => {
    const sv = e.target.closest('[data-save]');
    if (sv) { doSave(sv.closest('[data-id]').dataset.id); return; }
    const b = e.target.closest('[data-open]'); if (!b) return;
    cur = D.find(o => o.id === b.dataset.open); fill(); window.HEUI.open(sheet);
  });
  $('#oS-apply').addEventListener('click', () => say(TXT[L()].applyMsg));
  $('#oS-save').addEventListener('click', () => cur && doSave(cur.id));

  render();
  window.HE.onChange(() => { render(); fill(); });
  /* Return from login: finish the intended save, or open a saved item from My account */
  const qp = new URLSearchParams(location.search), toSave = qp.get('save'), toOpen = qp.get('open');
  if (toSave && D.some(o => o.id === toSave) && A && A.user()) {
    if (!isSaved(toSave)) doSave(toSave);
    history.replaceState(null, '', 'opportunities.html');
  }
  if (toOpen && D.some(o => o.id === toOpen)) { cur = D.find(o => o.id === toOpen); fill(); window.HEUI.open(sheet); }
})();
