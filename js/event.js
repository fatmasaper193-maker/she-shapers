/* هي Shapes · Event details + guest registration (no account). Data: js/events-data.js (demo). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const { D, TXT, fmt, modeTxt, esc } = window.HE_EVENT_DATA;
  const L = () => window.HE.lang;
  const id = new URLSearchParams(location.search).get('id');
  const e = D.find(x => x.id === id);
  if (!e) { $('#evMissing').hidden = false; $('#evPage').hidden = true; return; }

  const form = $('#rgForm'), done = $('#rgDone');
  const render = () => {
    const t = TXT[L()], x = e[L()];
    document.title = `${x.t} · هي Shapes`;
    $('#evCrumb').textContent = x.t;
    $('#evType').textContent = t[e.type];
    $('#evH').textContent = x.t;
    $('#evSum').textContent = x.sum;
    $('#evDate').innerHTML = `<b>${esc(fmt(e.date, { day: 'numeric' }))}</b><span>${esc(fmt(e.date, { month: 'long' }))}</span>`;
    $('#evFacts').innerHTML = [[t.date, fmt(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })], [t.time, fmt(e.date, { hour: 'numeric', minute: '2-digit' })], [t.dur, t.mins(e.dur)], [t.place, x.place], [t.format, modeTxt(e)]]
      .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('#evAbout').textContent = x.about;
    $('#evHosts').innerHTML = e.hosts.map(h => `<li>${esc(h[L()])}</li>`).join('');
    const ag = $('#evAgendaW'), fr = $('#evForW'), rc = $('#evRecapW');
    ag.hidden = !x.agenda.length; $('#evAgenda').innerHTML = x.agenda.map(a => `<li>${esc(a)}</li>`).join('');
    fr.hidden = !x.for; $('#evFor').textContent = x.for;
    rc.hidden = !e.past;
    if (e.past) { $('#evRecap').innerHTML = x.recap.map(a => `<li>${esc(a)}</li>`).join(''); $('#evRes').textContent = x.res; }
    /* Registration box by state */
    const st = e.past ? 'ended' : e.status;
    $('#rgState').textContent = t[st === 'ended' ? 'ended' : st];
    $('#rgState').className = 'ev-state ev-state--' + st;
    $('#rgOpen').hidden = st !== 'open';
    $('#rgShut').hidden = st === 'open';
    $('#rgShutMsg').textContent = st === 'full' ? (L() === 'ar' ? 'الأماكن كلها اتحجزت. تابعي الفعاليات الجاية.' : 'All places are taken. Check the other upcoming events.')
      : st === 'closed' ? (L() === 'ar' ? 'التسجيل في الفعالية دي اتقفل.' : 'Registration for this event has closed.')
      : (L() === 'ar' ? 'الفعالية دي خلصت.' : 'This event has ended.');
    $('#rModeW').hidden = e.mode.length < 2;
    $('#rgEvent').textContent = `${x.t} · ${fmt(e.date, { day: 'numeric', month: 'long' })}`;
  };

  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const t = TXT[L()], err = $('#rgErr'), name = $('#rName').value.trim(), c = $('#rContact').value.trim();
    err.hidden = true;
    const fail = (m, el) => { err.textContent = m; err.hidden = false; el.focus(); el.setAttribute('aria-invalid', 'true'); };
    [$('#rName'), $('#rContact'), $('#rConsent')].forEach(i => i.removeAttribute('aria-invalid'));
    if (!name) return fail(t.errName, $('#rName'));
    if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || /^\+?[\d\s٠-٩-]{8,15}$/.test(c))) return fail(t.errContact, $('#rContact'));
    if (!$('#rConsent').checked) return fail(t.errConsent, $('#rConsent'));
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.classList.add('is-loading');
    setTimeout(() => {   // simulated request (demo)
      btn.disabled = false; btn.classList.remove('is-loading');
      $('#rgSumName').textContent = name; $('#rgSumContact').textContent = c;
      form.hidden = true; done.hidden = false; done.focus();
      const u = window.HEAuth && window.HEAuth.user(); if (u) window.HEAuth.addEvent(u, e.id);
    }, 700);
  });
  $('#rgAgain').addEventListener('click', () => { form.reset(); form.hidden = false; done.hidden = true; $('#rName').focus(); });

  render();
  window.HE.onChange(render);
  if (location.hash === '#register' && !e.past && e.status === 'open') setTimeout(() => { $('#register').scrollIntoView({ block: 'start' }); }, 50);
})();
