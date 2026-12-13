/* هي Shapes · Short safety simulations (Digital Safety Labs).
   Each topic: up to 3 decisions → short summary. One screen = one task:
   situation (1–2 sentences + simulated phone) → "What would you do?" → 2–3 choices
   → short feedback (safe / not enough / risky + tip) → one Next button.
   No scores, no long stories, linear path. Topic data: HESim.mount('#sim', S). */
window.HESim = (() => {
  const UI = {
    ar: {
      chip: 'محاكاة · موقف خيالي', of: (i, n) => `القرار ${i} من ${n}`, summary: 'الخلاصة', restart: 'ابدئي من الأول', q: 'تعملي إيه؟',
      next: 'القرار اللي بعده', finish: 'شوفي الخلاصة', tip: 'الأأمن', phone: 'شاشة موبايل في المحاكاة',
      tone: { safe: 'اختيار آمن', mid: 'مش كفاية لوحده', risk: 'اختيار فيه خطر' },
      doThis: 'أأمن خطوات', keep: 'خدي معاكِ', help: 'لو محتاجة مساعدة', again: 'جربي تاني', labs: 'ارجعي لمعامل الأمان الرقمي', allHelp: 'كل جهات المساعدة',
      tbv: 'بانتظار التحقق', team: 'الفريق يأكده', note: 'هي مش خدمة طوارئ. الأرقام اللي عليها «بانتظار التحقق» الفريق هيأكدها قبل الإطلاق.'
    },
    en: {
      chip: 'Simulation · fictional situation', of: (i, n) => `Decision ${i} of ${n}`, summary: 'Summary', restart: 'Start over', q: 'What would you do?',
      next: 'Next decision', finish: 'See the summary', tip: 'Safest move', phone: 'Simulated phone screen',
      tone: { safe: 'Safe choice', mid: 'Not enough on its own', risk: 'Risky choice' },
      doThis: 'The safest steps', keep: 'Takeaways', help: 'If you need help', again: 'Try again', labs: 'Back to Digital Safety Labs', allHelp: 'All help options',
      tbv: 'To be verified', team: 'Team to confirm', note: 'هي is not an emergency service. Numbers marked «To be verified» will be confirmed by the team before launch.'
    }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = () => (window.HE && window.HE.lang) || 'ar';
  const N = n => (window.HE ? window.HE.num(n) : n);
  const tx = o => (o && typeof o === 'object' && !Array.isArray(o) ? (o[L()] != null ? o[L()] : o.ar) : o);
  const A = (ar, en) => ({ ar, en });
  const P = {
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    warn: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5v.5"/>', back: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>',
    arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'
  };
  const ic = (k, cls = '') => `<svg class="sim-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
  const TONE = { safe: 'check', mid: 'info', risk: 'warn' };

  /* ---------- simulated phone pieces (shared by all topics) ---------- */
  const ui = {
    av: (ch, img, tone) => img ? `<span class="ph-av"><img src="${img}" alt=""></span>` : `<span class="ph-av ph-av--${tone || 'grey'}" aria-hidden="true">${esc(ch)}</span>`,
    head: (title, sub, avHtml) => `<div class="ph-head">${avHtml || ''}<div><b>${esc(tx(title))}</b>${sub ? `<small>${esc(tx(sub))}</small>` : ''}</div></div>`,
    msgs: list => `<ul class="ph-msgs">${list.map(m => `<li class="ph-m ph-m--${m.me ? 'out' : 'in'}${m.warn ? ' ph-m--warn' : ''}">${m.name ? `<b>${esc(tx(m.name))}</b>` : ''}${m.html || ''}${m.t ? `<p>${esc(tx(m.t))}</p>` : ''}${m.when ? `<small>${esc(tx(m.when))}</small>` : ''}</li>`).join('')}</ul>`,
    notif: (app, t, extra = '') => `<div class="ph-notif${extra}"><b>${esc(tx(app))}</b><p>${esc(tx(t))}</p></div>`,
    sys: (t, kind = '') => `<p class="ph-sys ${kind}">${esc(tx(t))}</p>`,
    hidden: label => `<span class="ph-hidden" role="img" aria-label="${esc(tx(label))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A10 10 0 0112 5c6 0 10 7 10 7a17 17 0 01-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.7 0 3.2-.5 4.5-1.2"/></svg><span>${esc(tx(label))}</span></span>`
  };

  function mount(sel, S) {
    const root = document.querySelector(sel); if (!root) return;
    const D = S.decisions, n = D.length;
    let i = 0, pick = null;
    root.classList.add('sim', 'sim--' + (S.accent || 'coral'));
    const $ = s => root.querySelector(s);
    const bar = () => `<div class="ph-status" aria-hidden="true"><span>${L() === 'ar' ? '٩:٤١' : '9:41'}</span><span class="ph-sig"><i></i><i></i><i></i></span></div>`;

    const progress = () => {
      const done = i >= n, u = UI[L()];
      return `<div class="sim-top">
        <span class="sim-chip">${esc(u.chip)}</span>
        <div class="sim-prog"><ol class="sim-dots" aria-hidden="true">${D.map((_, k) => `<li class="${k < i || done ? 'done' : k === i ? 'cur' : ''}">${k < i || done ? ic('check') : N(k + 1)}</li>`).join('')}<li class="${done ? 'cur' : ''}">${ic('bulb')}</li></ol>
          <p class="sim-prog-t">${esc(done ? u.summary : u.of(N(i + 1), N(n)))}</p></div>
        ${i > 0 || pick ? `<button type="button" class="sim-restart" data-act="restart">${ic('back')}<span>${esc(u.restart)}</span></button>` : ''}
      </div>`;
    };

    const decision = () => {
      const u = UI[L()], d = D[i], ch = pick && d.choices.find(c => c.id === pick);
      const scr = (ch && ch.screen) || d.screen;
      return `<div class="sim-stage">
        <div class="sim-phone"><div class="ph" role="group" aria-label="${esc(u.phone)}"><div class="ph-screen">${bar()}${scr ? scr(ui, L()) : ''}</div></div></div>
        <div class="sim-main">
          <p class="sim-sit" id="simSit" tabindex="-1">${esc(tx(d.sit))}</p>
          <fieldset class="sim-q"><legend>${esc(tx(d.q) || u.q)}</legend>
            <div class="sim-choices">${d.choices.map(c => {
              const on = c.id === pick;
              return `<button type="button" class="sim-choice${on ? ' is-on sim-choice--' + c.tone : ''}" data-pick="${c.id}" aria-pressed="${on}"${pick && !on ? ' disabled' : ''}>${on ? ic(TONE[c.tone]) : '<span class="sim-dot" aria-hidden="true"></span>'}<span>${esc(tx(c.label))}</span></button>`;
            }).join('')}</div>
          </fieldset>
          ${ch ? `<div class="sim-fb sim-fb--${ch.tone}" id="simFb" tabindex="-1" role="status">
              <p class="sim-tone">${ic(TONE[ch.tone])}${esc(u.tone[ch.tone])}</p>
              <p class="sim-res">${esc(tx(ch.res))}</p>
              <p class="sim-tip">${ic('bulb')}<span><b>${esc(u.tip)}:</b> ${esc(tx(ch.tip))}</span></p>
              <button type="button" class="btn sim-next" data-act="next">${esc(i + 1 < n ? u.next : u.finish)} ${ic('arrow', 'i-dir')}</button>
            </div>` : ''}
        </div></div>`;
    };

    const supportRows = rows => `<ul class="sim-sup">${rows.map(r => `<li><span>${esc(tx(r.name))}</span><a class="sim-call" href="tel:${r.n}" dir="ltr">${r.n}</a><span class="vs ${r.ok ? 'vs--ok' : 'vs--tbv'}">${esc(r.ok ? UI[L()].team : UI[L()].tbv)}</span></li>`).join('')}</ul>`;
    const summary = () => {
      const u = UI[L()], E = S.end;
      return `<div class="sim-end">
        <h2 class="sim-end-h" id="simEndH" tabindex="-1">${esc(tx(E.title))}</h2>
        <div class="sim-end-grid">
          <section class="sim-card sim-card--main"><h3>${esc(u.doThis)}</h3><ol class="sim-steps">${E.safest.map((x, k) => `<li><b>${N(k + 1)}</b><span>${esc(tx(x))}</span></li>`).join('')}</ol></section>
          <section class="sim-card"><h3>${esc(u.keep)}</h3><ul class="sim-ticks">${E.takeaways.map(x => `<li>${ic('check')}<span>${esc(tx(x))}</span></li>`).join('')}</ul></section>
          <section class="sim-card sim-card--help"><h3>${esc(u.help)}</h3>${E.helpText ? `<p class="sim-help-t">${esc(tx(E.helpText))}</p>` : ''}${E.rows && E.rows.length ? supportRows(E.rows) + `<p class="sim-sup-n">${esc(u.note)}</p>` : ''}
            <a class="text-link" href="#help">${esc(u.allHelp)} ${ic('arrow', 'i-dir')}</a></section>
        </div>
        <div class="sim-acts"><button type="button" class="btn" data-act="restart">${ic('back')} ${esc(u.again)}</button><a class="btn btn--ghost" href="labs.html">${esc(u.labs)}</a></div>
      </div>`;
    };

    const render = focus => {
      root.innerHTML = progress() + (i < n ? decision() : summary());
      root.dataset.step = i < n ? String(i + 1) : 'end';
      if (!focus) return;
      const t = i >= n ? $('#simEndH') : pick ? $('#simFb') : $('#simSit');
      if (t) t.focus({ preventScroll: true });
      if (pick && i < n) { const fb = $('#simFb').getBoundingClientRect(); if (fb.bottom > innerHeight || fb.top < 0) $('#simFb').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else { const r = root.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.4) root.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    };

    root.addEventListener('click', e => {
      const b = e.target.closest('[data-pick],[data-act]'); if (!b || !root.contains(b)) return;
      if (b.dataset.pick) { if (pick) return; pick = b.dataset.pick; render(true); return; }
      if (b.dataset.act === 'next') { i++; pick = null; render(true); }
      if (b.dataset.act === 'restart') { i = 0; pick = null; render(true); }
    });
    render(false);
    if (window.HE) window.HE.onChange(() => render(false));
  }
  return { mount, A, esc, tx };
})();
