/* هي Shapes · Digital-safety lab detail pages: support form. */
(() => {
  const $ = s => document.querySelector(s);
  const L = () => (window.HE && window.HE.lang) || 'ar';

  /* ---------- Support form ---------- */
  const form = $('#sForm');
  if (form) {
    const T = {
      ar: { whatsapp: 'رقم الواتساب', call: 'رقم الموبايل', email: 'الإيميل', errPhone: 'اكتبي رقم موبايل صحيح.', errEmail: 'اكتبي إيميل صحيح.', errConsent: 'محتاجين موافقتك عشان نقدر نتواصل معاكِ.' },
      en: { whatsapp: 'WhatsApp number', call: 'Mobile number', email: 'Email', errPhone: 'Please enter a valid mobile number.', errEmail: 'Please enter a valid email.', errConsent: 'We need your consent to contact you.' }
    };
    const contact = $('#sfContact'), lab = $('#sfContactL'), cE = $('#sfContactE'), consent = $('#sfConsent'), kE = $('#sfConsentE');
    const method = () => form.elements.method.value;
    const syncLabel = () => {
      const m = method(), t = T[L()];
      lab.textContent = t[m]; lab.removeAttribute('data-en'); lab.removeAttribute('data-ar');
      contact.type = m === 'email' ? 'email' : 'tel';
      contact.inputMode = m === 'email' ? 'email' : 'tel';
      contact.placeholder = m === 'email' ? 'name@example.com' : '01xxxxxxxxx';
    };
    form.addEventListener('change', e => { if (e.target.name === 'method') { syncLabel(); cE.hidden = true; } });
    window.HE && window.HE.onChange(syncLabel);
    syncLabel();
    const showErr = (el, input, msg) => { el.textContent = msg; el.hidden = false; input.setAttribute('aria-invalid', 'true'); };
    form.addEventListener('submit', e => {
      e.preventDefault();
      const t = T[L()]; let ok = true;
      cE.hidden = kE.hidden = true; contact.removeAttribute('aria-invalid'); consent.removeAttribute('aria-invalid');
      const v = contact.value.trim();
      if (method() === 'email') { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { showErr(cE, contact, t.errEmail); ok = false; } }
      else if (!/^\+?[0-9٠-٩\s-]{8,15}$/.test(v)) { showErr(cE, contact, t.errPhone); ok = false; }
      if (!consent.checked) { showErr(kE, consent, t.errConsent); ok = false; }
      if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }
      form.reset(); syncLabel();
      form.hidden = true; const d = $('#sDone'); d.hidden = false; d.focus();
    });
  }
})();
