/* هي Shapes · Events page: upcoming (filters) + past archive. Data: js/events-data.js (demo). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { D, TXT, fmt, esc } = window.HE_EVENT_DATA;
  const L = () => window.HE.lang, N = n => window.HE.num(n);
  const C = {
    ar: { count: n => n === 1 ? 'فعالية واحدة' : `${N(n)} فعاليات`, empty: 'مفيش فعاليات بالفلاتر دي. جرّبي «أي وقت» أو «الكل».' },
    en: { count: n => n === 1 ? '1 event' : `${n} events`, empty: 'No events match these filters. Try "Any time" or "All".' }
  };
  const up = D.filter(e => !e.past).sort((a, b) => a.in - b.in), past = D.filter(e => e.past).sort((a, b) => b.in - a.in);
  const state = { type: 'all', date: 'all', mode: 'all', q: '' };
  const list = $('#eList'), pastList = $('#pList'), count = $('#eCount'), clear = $('#eClear');
  const hasQ = e => !state.q || ['ar', 'en'].some(l => (e[l].t + ' ' + e[l].place + ' ' + e[l].sum).toLowerCase().includes(state.q.toLowerCase()));
  const match = e => hasQ(e) && (state.type === 'all' || e.type === state.type) &&
    (state.mode === 'all' || e.mode.includes(state.mode)) &&
    (state.date === 'all' || (state.date === 'week' ? e.in <= 7 : state.date === 'month' ? e.in <= 30 : e.in > 30));

  const card = e => {
    const t = TXT[L()], x = e[L()];
    const action = e.past ? `<a class="btn btn--ev btn--ghost" href="event.html?id=${e.id}">${esc(t.recap)}</a>`
      : e.status === 'open' ? `<a class="btn btn--ev" href="event.html?id=${e.id}#register">${esc(t.reg)}</a>`
      : `<span class="ev-state ev-state--${e.status}">${esc(t[e.status])}</span>`;
    return `<article class="ev${e.past ? ' ev--past' : ''}">
      <div class="ev-date"><b>${esc(fmt(e.date, { day: 'numeric' }))}</b><span>${esc(fmt(e.date, { month: 'long' }))}</span></div>
      <div class="ev-body">
        <div><span class="chip chip--cream">${esc(t[e.type])}</span></div>
        <h3><a href="event.html?id=${e.id}">${esc(x.t)}</a></h3>
        <p class="ev-sum">${esc(x.sum)}</p>
        <div class="ev-meta">
          <span><svg class="i"><use href="#i-cal"/></svg>${esc(fmt(e.date, { weekday: 'long' }))}</span>
          <span><svg class="i"><use href="#i-clock"/></svg>${esc(fmt(e.date, { hour: 'numeric', minute: '2-digit' }))}</span>
          <span><svg class="i"><use href="#${e.mode.includes('inperson') ? 'i-pin' : 'i-online'}"/></svg>${esc(x.place)}</span>
        </div>
        <div class="ev-actions">${action}
          <a class="text-link" href="event.html?id=${e.id}">${esc(t.details)} <svg class="i i-dir"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </article>`;
  };

  const render = () => {
    const rows = up.filter(match);
    count.textContent = C[L()].count(rows.length);
    clear.hidden = state.type === 'all' && state.date === 'all' && state.mode === 'all' && !state.q;
    list.innerHTML = rows.length ? rows.map(card).join('') : `<p class="pg-empty">${esc(C[L()].empty)}</p>`;
    pastList.innerHTML = past.map(card).join('');
  };
  const bindTabs = (id, key) => $(id).addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    state[key] = b.dataset.v; $$('button', $(id)).forEach(x => x.setAttribute('aria-pressed', String(x === b))); render();
  });
  let qT; const qIn = $('#eQ'); if (qIn) qIn.addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { state.q = e.target.value.trim(); render(); }, 120); });
  bindTabs('#eType', 'type'); bindTabs('#eDate', 'date'); bindTabs('#eMode', 'mode');
  clear.addEventListener('click', () => {
    Object.keys(state).forEach(k => state[k] = 'all'); state.q = ''; const qi = $('#eQ'); if (qi) qi.value = '';
    ['#eType', '#eDate', '#eMode'].forEach(id => $$('button', $(id)).forEach((x, i) => x.setAttribute('aria-pressed', String(i === 0))));
    render();
  });
  render();
  window.HE.onChange(render);
})();
