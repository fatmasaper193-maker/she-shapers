/* هي Shapes · Join us: four paths, role-specific forms, validation, confirmation (demo, nothing is sent). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const L = () => window.HE.lang;
  const ERR = {
    ar: { req: 'الخانة دي مطلوبة.', email: 'اكتبي إيميل صحيح.', tel: 'اكتبي رقم موبايل صحيح.', contact: 'اكتبي إيميل أو رقم موبايل صحيح.', url: 'اكتبي رابط صحيح يبدأ بـ https://', consent: 'محتاجين موافقتك عشان نقدر نراجع طلبك.', top: 'فيه خانات محتاجة تتظبط.' },
    en: { req: 'This field is required.', email: 'Please enter a valid email.', tel: 'Please enter a valid mobile number.', contact: 'Please enter a valid email or mobile number.', url: 'Please enter a valid link starting with https://', consent: 'We need your consent to review your application.', top: 'Some fields need fixing.' }
  };
  const RE = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, tel: /^\+?[\d\s٠-٩-]{8,15}$/, url: /^https?:\/\/[^\s.]+\.[^\s]+$/i };
  const role = new URLSearchParams(location.search).get('role');
  const form = role && $(`#f-${role}`);
  if (!form) return;

  $('#form').hidden = false;
  $(`[data-role-name="${role}"]`).hidden = false;
  form.hidden = false;
  $$('.jn-card').forEach(c => { if (c.getAttribute('href').includes(`role=${role}`)) c.classList.add('is-active'); });
  requestAnimationFrame(() => $('#form').scrollIntoView({ block: 'start' }));

  const setErr = (id, msg) => {
    const el = $(`#${id}E`), inp = $(`#${id}`);
    if (!el) return;
    el.textContent = msg || ''; el.hidden = !msg;
    if (inp && inp.tagName !== 'FIELDSET') msg ? inp.setAttribute('aria-invalid', 'true') : inp.removeAttribute('aria-invalid');
  };
  const check = el => {
    const t = ERR[L()], v = (el.value || '').trim(), k = el.dataset.kind;
    if (el.dataset.req && !v) return t.req;
    if (!v) return '';
    if (k === 'email' && !RE.email.test(v)) return t.email;
    if (k === 'tel' && !RE.tel.test(v)) return t.tel;
    if (k === 'contact' && !RE.email.test(v) && !RE.tel.test(v)) return t.contact;
    if (k === 'url' && !RE.url.test(v)) return t.url;
    return '';
  };
  const inputs = $$('input[id]:not([type=checkbox]):not([type=radio]), textarea, select', form);
  inputs.forEach(i => i.addEventListener('blur', () => { if (i.value) setErr(i.id, check(i)); }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    inputs.forEach(i => { const m = check(i); setErr(i.id, m); if (m && !first) first = i; });
    const c = $('[data-consent]', form), ce = $('[data-consent-err]', form);
    ce.hidden = c.checked; ce.textContent = c.checked ? '' : ERR[L()].consent;
    if (!c.checked && !first) first = c;
    if (first) { first.focus(); return; }
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.classList.add('is-loading');
    setTimeout(() => {                       // simulated request (demo)
      btn.disabled = false; btn.classList.remove('is-loading');
      form.hidden = true; form.reset();
      $('#stepForm').classList.replace('cur', 'done'); $('#stepDone').classList.add('cur');
      const d = $(`#d-${role}`); d.hidden = false; d.focus();
    }, 700);
  });
  window.HE.onChange(() => inputs.forEach(i => { if ($(`#${i.id}E`) && !$(`#${i.id}E`).hidden) setErr(i.id, check(i)); }));
})();
