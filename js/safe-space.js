/* هي Shapes · Safe space: sample discussions, rules-before-first-post, anonymous/nickname posting,
   review-before-publish, replies and private reporting. Nothing is sent or stored. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const L = () => window.HE.lang, N = n => window.HE.num(n);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const TOPICS = { all: ['كل المواضيع', 'All topics'], study: ['الدراسة والشغل', 'Study & work'], family: ['الأهل والعلاقات', 'Family & relationships'], mind: ['الصحة النفسية', 'Wellbeing'], online: ['الأمان أونلاين', 'Online safety'], self: ['الثقة بالنفس', 'Self-confidence'] };
  const TXT = {
    ar: { ask: 'سؤال', share: 'تجربة', anon: 'مجهولة', replies: n => n === 0 ? 'لسه مفيش ردود' : n === 1 ? 'رد واحد' : `${N(n)} ردود`, hide: 'اخفي الردود', report: 'بلّغي',
      reply: 'اكتبي رد', replyPh: 'ردّك بلطف…', replySend: 'ابعتي الرد', replyAnon: 'الرد هيظهر من غير اسم، بعد المراجعة.', replyDone: 'ردك وصل للمراجعة، وهيظهر بعد الموافقة.', replyEmpty: 'اكتبي ردك الأول.',
      ago: h => h < 24 ? `من ${N(h)} ساعة` : `من ${N(Math.round(h / 24))} يوم`, empty: 'مفيش مواضيع هنا لسه. ابدئي إنتِ أول موضوع.',
      errText: 'اكتبي على الأقل ١٥ حرف.', errPII: 'شيلي أي رقم تليفون أو إيميل أو لينك، عشان أمانك.', errNick: 'اكتبي اسم مستعار أو اختاري «من غير اسم».' },
    en: { ask: 'Question', share: 'Experience', anon: 'Anonymous', replies: n => n === 0 ? 'No replies yet' : n === 1 ? '1 reply' : `${n} replies`, hide: 'Hide replies', report: 'Report',
      reply: 'Write a reply', replyPh: 'Reply kindly…', replySend: 'Send reply', replyAnon: 'Your reply appears anonymously, after review.', replyDone: 'Your reply was sent for review and will appear once approved.', replyEmpty: 'Please write your reply first.',
      ago: h => h < 24 ? `${h}h ago` : `${Math.round(h / 24)}d ago`, empty: 'No topics here yet. Be the first to start one.',
      errText: 'Please write at least 15 characters.', errPII: 'Please remove any phone number, email or link, for your safety.', errNick: 'Add a nickname or choose "Anonymous".' }
  };

  // Sample posts (illustrative only).
  const P = [
    { id: 'p1', kind: 'ask', topic: 'study', nick: null, h: 2,
      ar: 'بدأت شغل جديد ومديري بيعلّي صوته عليّا قدام الناس. أتصرف إزاي من غير ما أخسر الشغل؟', en: 'I started a new job and my manager raises his voice at me in front of others. How do I handle it without losing the job?',
      r: [{ nick: 'نور الصباح', en_nick: 'Morning light', ar: 'حصلي حاجة شبه كده. اتكلمت معاه لوحدنا بهدوء وقلتله إن ده بيأثر على شغلي، وفرقت كتير.', en: 'Something similar happened to me. I spoke to him calmly in private and said it affects my work, and it really helped.' },
          { nick: null, ar: 'اكتبي المواقف بالتاريخ، عشان لو احتجتي تكلمي الموارد البشرية بعدين.', en: 'Write down each incident with the date, in case you need to talk to HR later.' }] },
    { id: 'p2', kind: 'share', topic: 'self', nick: 'فراشة', en_nick: 'Butterfly', h: 5,
      ar: 'أول مرة أقدّم في مسابقة وأتكلم قدام لجنة. كنت مرعوبة بس عملتها! حبيت أقولكم إن الخطوة الأولى هي الأصعب.', en: 'First time I applied to a competition and spoke in front of a panel. I was terrified but I did it! Just wanted to say the first step is the hardest.',
      r: [{ nick: null, ar: 'فخورة بيكِ جدًا! ده شجعني أقدّم أنا كمان.', en: "So proud of you! This encouraged me to apply too." }] },
    { id: 'p3', kind: 'ask', topic: 'online', nick: null, h: 9,
      ar: 'حد عمل حساب باسمي وبيكلم صحابي. أعمل إيه الأول؟', en: "Someone made an account with my name and is messaging my friends. What do I do first?",
      r: [{ nick: 'مها', en_nick: 'Maha', ar: 'خدي سكرين شوت وبلّغي عن الحساب كانتحال شخصية، وقولي لصحابك مايردوش. وفي صفحة معامل الأمان الرقمي خطوات مفيدة.', en: 'Take screenshots, report it as impersonation, and tell your friends not to reply. The digital safety labs have useful steps too.' }] },
    { id: 'p4', kind: 'share', topic: 'mind', nick: null, h: 20,
      ar: 'الفترة اللي فاتت كنت حاسة إني تايهة. اللي ساعدني إني بقيت أكتب كل يوم ٣ حاجات حلوة حصلت، حتى لو صغيرة.', en: 'Lately I felt lost. What helped was writing 3 good things every day, even small ones.', r: [] },
    { id: 'p5', kind: 'ask', topic: 'family', nick: 'سما', en_nick: 'Sama', h: 30,
      ar: 'أهلي رافضين إني أسافر للدراسة. إزاي أفتح الموضوع معاهم تاني من غير خناق؟', en: "My family won't let me travel to study. How can I bring it up again without a fight?",
      r: [{ nick: null, ar: 'جربي تجهزي كل المعلومات اللي تطمنهم: السكن، الأمان، مين هيكون معاكِ.', en: 'Try preparing everything that reassures them: housing, safety, who will be with you.' },
          { nick: 'ياسمينة', en_nick: 'Jasmine', ar: 'ساعدني إني خليت حد كبير يثقوا فيه يتكلم معاهم.', en: 'It helped me to ask an older person they trust to talk to them.' }] },
    { id: 'p6', kind: 'share', topic: 'study', nick: null, h: 52,
      ar: 'خلصت أول كورس أونلاين ليّا في البرمجة. لو حد عايز يبدأ، ابدئي بحاجة صغيرة كل يوم.', en: 'I finished my first online coding course. If you want to start, do something small every day.', r: [] }
  ];

  const state = { kind: 'all', topic: 'all' };
  const list = $('#sList'), topics = $('#sTopic');
  const tName = k => TOPICS[k][L() === 'ar' ? 0 : 1];
  const who = x => x.nick ? (L() === 'ar' ? x.nick : (x.en_nick || x.nick)) : TXT[L()].anon;

  const renderTopics = () => {
    topics.innerHTML = Object.keys(TOPICS).map(k => `<button type="button" data-v="${k}" aria-pressed="${state.topic === k}">${esc(tName(k))}</button>`).join('');
    const sel = $('#cTopic'); if (sel) sel.innerHTML = Object.keys(TOPICS).filter(k => k !== 'all').map(k => `<option value="${k}">${esc(tName(k))}</option>`).join('');
  };

  const open = new Set();
  const render = () => {
    const t = TXT[L()];
    const rows = P.filter(p => (state.kind === 'all' || p.kind === state.kind) && (state.topic === 'all' || p.topic === state.topic));
    list.innerHTML = rows.length ? rows.map(p => {
      const isOpen = open.has(p.id);
      return `<li class="ss-post" data-id="${p.id}">
        <div class="ss-meta"><span class="ss-kind ss-kind--${p.kind}">${esc(t[p.kind])}</span><span>${esc(tName(p.topic))}</span></div>
        <p class="ss-text">${esc(p[L()])}</p>
        <div class="ss-foot">
          <span class="ss-who"><span class="ss-av" aria-hidden="true">${p.nick ? esc(who(p).trim()[0]) : '?'}</span>${esc(who(p))} · ${esc(t.ago(p.h))}</span>
          <span class="ss-acts">
            <button type="button" class="ss-link" data-toggle aria-expanded="${isOpen}">${esc(isOpen ? t.hide : t.replies(p.r.length))}</button>
            <button type="button" class="ss-link ss-report" data-report><svg class="i"><use href="#i-flag"/></svg>${esc(t.report)}</button>
          </span>
        </div>
        ${isOpen ? `<div class="ss-replies">
          ${p.r.map(r => `<div class="ss-reply"><p>${esc(r[L()])}</p><div class="ss-foot"><span class="ss-who">${esc(who(r))}</span><button type="button" class="ss-link ss-report" data-report><svg class="i"><use href="#i-flag"/></svg>${esc(t.report)}</button></div></div>`).join('')}
          <form class="ss-rform" novalidate>
            <label class="sr-only" for="rp-${p.id}">${esc(t.reply)}</label>
            <textarea id="rp-${p.id}" rows="2" maxlength="600" placeholder="${esc(t.replyPh)}"></textarea>
            <div class="ss-rrow"><span class="hint">${esc(t.replyAnon)}</span><button class="btn btn--sm" type="submit">${esc(t.replySend)}</button></div>
            <p class="ss-rmsg" role="status"></p>
          </form>
        </div>` : ''}
      </li>`;
    }).join('') : `<li class="pg-empty">${esc(t.empty)}</li>`;
  };

  const PII = /(\+?\d[\d\s-]{7,}\d)|([^\s@]+@[^\s@]+\.[^\s@]+)|(https?:\/\/|www\.)/i;

  list.addEventListener('click', e => {
    const li = e.target.closest('.ss-post'); if (!li) return;
    if (e.target.closest('[data-toggle]')) { open.has(li.dataset.id) ? open.delete(li.dataset.id) : open.add(li.dataset.id); render(); const ta = $(`#rp-${li.dataset.id}`); ta && ta.focus(); return; }
    if (e.target.closest('[data-report]')) openReport();
  });
  list.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, ta = $('textarea', f), msg = $('.ss-rmsg', f), t = TXT[L()], v = ta.value.trim();
    msg.classList.remove('is-err');
    if (!v) { msg.textContent = t.replyEmpty; msg.classList.add('is-err'); ta.focus(); return; }
    if (PII.test(v)) { msg.textContent = t.errPII; msg.classList.add('is-err'); ta.focus(); return; }
    ta.value = ''; msg.textContent = t.replyDone;
  });

  $('#sKind').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.kind = b.dataset.v; $$('#sKind button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); render(); });
  topics.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.topic = b.dataset.v; renderTopics(); render(); });
  const sClear = $('#sClear'); if (sClear) sClear.addEventListener('click', () => { state.kind = 'all'; state.topic = 'all'; $$('#sKind button').forEach((x, i) => x.setAttribute('aria-pressed', String(i === 0))); renderTopics(); render(); });

  /* Compose: rules first (once per visit), then the form. Nothing is stored. */
  const cSheet = $('#cSheet'), cRules = $('#cRules'), cForm = $('#cForm'), cDone = $('#cDone');
  let agreed = false;
  const openCompose = () => {
    cDone.hidden = true; cForm.reset(); $('#cNickW').hidden = true; $('#cTextE').hidden = true;
    cRules.hidden = agreed; cForm.hidden = !agreed; $('#cAgreeE').hidden = true;
    window.HEUI.open(cSheet);
  };
  $$('[data-compose]').forEach(b => b.addEventListener('click', openCompose));
  $('#cNext').addEventListener('click', () => {
    if (!$('#cAgree').checked) { $('#cAgreeE').hidden = false; $('#cAgree').focus(); return; }
    agreed = true; cRules.hidden = true; cForm.hidden = false; $('input[name=kind]', cForm).focus();
  });
  cForm.addEventListener('change', e => { if (e.target.name === 'who') $('#cNickW').hidden = e.target.value !== 'nick'; });
  cForm.addEventListener('submit', e => {
    e.preventDefault();
    const t = TXT[L()], err = $('#cTextE'), v = $('#cText').value.trim(), nick = cForm.elements.who.value === 'nick';
    err.hidden = true;
    const fail = (m, el) => { err.textContent = m; err.hidden = false; el.focus(); };
    if (nick && !$('#cNick').value.trim()) return fail(t.errNick, $('#cNick'));
    if (v.length < 15) return fail(t.errText, $('#cText'));
    if (PII.test(v) || (nick && PII.test($('#cNick').value))) return fail(t.errPII, $('#cText'));
    cForm.reset(); cForm.hidden = true; cDone.hidden = false; cDone.focus();
  });

  /* Report */
  const rSheet = $('#rSheet'), rForm = $('#rForm'), rDone = $('#rDone');
  const openReport = () => { rForm.reset(); rForm.hidden = false; rDone.hidden = true; $('#rErr').hidden = true; window.HEUI.open(rSheet); };
  rForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!rForm.elements.why.value) { $('#rErr').hidden = false; return; }
    rForm.hidden = true; rDone.hidden = false; rDone.focus();
  });

  renderTopics(); render();
  window.HE.onChange(() => { renderTopics(); render(); });
})();
