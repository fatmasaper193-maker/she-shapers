/* هي Shapes · Demo authentication screens (login, sign up, password recovery).
   Uses window.HEAuth from main.js. Login always returns to the intended action (?next=). */
(() => {
  const $ = s => document.querySelector(s);
  const A = window.HEAuth, L = () => window.HE.lang;
  const T = {
    ar: { req: 'الخانة دي مطلوبة.', email: 'اكتبي إيميل صحيح.', nick: 'الاسم المستعار من ٣ لـ ٢٤ حرف.', pwLen: 'كلمة السر لازم تكون ٨ حروف على الأقل، وفيها حروف وأرقام.', pwMatch: 'كلمتين السر مش زي بعض.',
      invalid: 'الإيميل أو الاسم المستعار أو كلمة السر مش صح.', emailTaken: 'فيه حساب بالإيميل ده. جرّبي تدخلي.', nickTaken: 'الاسم المستعار ده مستخدم. اختاري اسم تاني.', hello: n => `أهلًا يا ${n}! حسابك التجريبي اتعمل.`,
      nextSave: 'ادخلي عشان نحفظلك الفرصة، وهنرجعك ليها على طول.', show: 'إظهار كلمة السر', hide: 'إخفاء كلمة السر', loggedIn: n => `إنتِ داخلة بالفعل باسم ${n}.` },
    en: { req: 'This field is required.', email: 'Please enter a valid email.', nick: 'Nickname must be 3 to 24 characters.', pwLen: 'Password must be at least 8 characters with letters and numbers.', pwMatch: "Passwords don't match.",
      invalid: 'Email, nickname or password is incorrect.', emailTaken: 'An account with this email exists. Try logging in.', nickTaken: 'This nickname is taken. Please choose another.', hello: n => `Hi ${n}! Your demo account is ready.`,
      nextSave: "Log in so we can save the opportunity. We'll take you right back to it.", show: 'Show password', hide: 'Hide password', loggedIn: n => `You're already logged in as ${n}.` }
  };
  const t = () => T[L()];
  const params = new URLSearchParams(location.search);
  const next = A.safeNext(params.get('next'));
  const go = fallback => { location.href = next || fallback; };
  const demoBtn = $('#demoLogin');
  if (demoBtn) demoBtn.addEventListener('click', async () => {
    demoBtn.disabled = true; demoBtn.classList.add('is-loading');
    await A.seedDemo(); go('account.html');
  });
  const err = (id, m) => { const e = $(`#${id}E`), i = $(`#${id}`); if (e) { e.textContent = m || ''; e.hidden = !m; } if (i) m ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return !m; };
  const busy = (btn, on) => { btn.disabled = on; btn.classList.toggle('is-loading', on); };
  const alertBox = m => { const a = $('#auAlert'); if (a) { a.textContent = m || ''; a.hidden = !m; } };
  const pwOk = v => v.length >= 8 && /[A-Za-z؀-ۿ]/.test(v) && /\d/.test(v);

  /* Show / hide password */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-eye]'); if (!b) return;
    const i = $('#' + b.dataset.eye), show = i.type === 'password';
    i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show));
    b.setAttribute('aria-label', show ? t().hide : t().show);
  });
  /* Keep ?next= when switching between login and sign-up */
  ['#toSignup', '#toLogin'].forEach(s => { const a = $(s); if (a && next) a.href += '?next=' + encodeURIComponent(next); });

  /* ---------- Login ---------- */
  const lf = $('#loginForm');
  if (lf) {
    const me = A.user();
    if (me && !next) alertBox(t().loggedIn(me.nick));
    const nextNote = () => { if (next && /save=/.test(next)) $('#auNext').textContent = t().nextSave; };
    nextNote(); window.HE.onChange(nextNote);
    lf.addEventListener('submit', async e => {
      e.preventDefault(); alertBox('');
      const id = $('#lId').value.trim(), pw = $('#lPw').value;
      const ok = err('lId', id ? '' : t().req) & err('lPw', pw ? '' : t().req);
      if (!ok) { (id ? $('#lPw') : $('#lId')).focus(); return; }
      const btn = lf.querySelector('[type=submit]'); busy(btn, true);
      const r = await A.logIn(id, pw);
      setTimeout(() => {
        busy(btn, false);
        if (r.error) { alertBox(t().invalid); $('#lPw').value = ''; $('#lPw').focus(); return; }
        go('account.html');
      }, 500);
    });
  }

  /* ---------- Sign up ---------- */
  const sf = $('#signupForm');
  if (sf) {
    const rules = () => { const v = $('#sPw').value; $('#pwRules [data-r=len]').classList.toggle('ok', v.length >= 8); $('#pwRules [data-r=mix]').classList.toggle('ok', /[A-Za-z؀-ۿ]/.test(v) && /\d/.test(v)); };
    $('#sPw').addEventListener('input', rules);
    sf.addEventListener('submit', async e => {
      e.preventDefault(); alertBox('');
      const nick = $('#sNick').value.trim(), email = $('#sEmail').value.trim(), pw = $('#sPw').value, pw2 = $('#sPw2').value;
      const checks = [
        ['sNick', !nick ? t().req : (nick.length < 3 ? t().nick : '')],
        ['sEmail', !email ? t().req : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? t().email : '')],
        ['sPw', !pw ? t().req : (!pwOk(pw) ? t().pwLen : '')],
        ['sPw2', !pw2 ? t().req : (pw2 !== pw ? t().pwMatch : '')]
      ];
      let first = null; checks.forEach(([id, m]) => { err(id, m); if (m && !first) first = id; });
      if (first) { $('#' + first).focus(); return; }
      const btn = sf.querySelector('[type=submit]'); busy(btn, true);
      const r = await A.signUp({ nick, email, password: pw });
      setTimeout(() => {
        busy(btn, false);
        if (r.error) { err(r.error === 'emailTaken' ? 'sEmail' : 'sNick', t()[r.error]); $(r.error === 'emailTaken' ? '#sEmail' : '#sNick').focus(); return; }
        $('#suStep').hidden = true; $('#suDone').hidden = false;
        $('#suHello').textContent = t().hello(r.user.nick);
        if (next) $('#suGo').href = next;
        $('#suDone').focus();
      }, 500);
    });
  }

  /* ---------- Password recovery ---------- */
  const ff = $('#fgForm');
  if (ff) {
    let target = null;
    ff.addEventListener('submit', e => {
      e.preventDefault();
      const id = $('#fId').value.trim();
      if (!err('fId', id ? '' : t().req)) { $('#fId').focus(); return; }
      target = A.find(id);             // the same message is shown whether or not the account exists
      const btn = ff.querySelector('[type=submit]'); busy(btn, true);
      setTimeout(() => { busy(btn, false); $('#fgReq').hidden = true; $('#fgSent').hidden = false; $('#fgSent').focus(); }, 600);
    });
    $('#fgOpen').addEventListener('click', () => { $('#fgSent').hidden = true; $('#fgReset').hidden = false; $('#rPw').focus(); });
    $('#rsForm').addEventListener('submit', async e => {
      e.preventDefault();
      const pw = $('#rPw').value, pw2 = $('#rPw2').value;
      const a = err('rPw', !pw ? t().req : (!pwOk(pw) ? t().pwLen : '')), b = err('rPw2', !pw2 ? t().req : (pw2 !== pw ? t().pwMatch : ''));
      if (!a || !b) { $(a ? '#rPw2' : '#rPw').focus(); return; }
      if (target) await A.setPassword(target, pw);
      $('#fgReset').hidden = true; $('#fgDone').hidden = false; $('#fgDone').focus();
    });
  }
})();
