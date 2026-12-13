/* هي Shapes · Team login (IA flow 10, DEMO).
   Team Dashboard URL → Team Login → Authenticate → Authorized member?
   Yes → Dashboard Overview · No → Access denied or request access. */
{
  const $ = s => document.querySelector(s);
  const tx = (ar, en) => window.HE.lang === 'en' ? en : ar;
  const next = (() => { const n = new URLSearchParams(location.search).get('next') || ''; return /^#[a-z0-9/_-]*$/i.test(n) ? n : '#overview'; })();

  if (window.HETeam.member()) location.replace('index.html' + next);

  const alertBox = $('#alert');
  let lastErr = null;
  const MSG = {
    invalid: () => tx('الإيميل أو كلمة السر مش صح. جرّبي تاني.', 'Wrong email or password. Please try again.'),
    empty: () => tx('اكتبي إيميل الفريق وكلمة السر.', 'Enter your team email and password.'),
    invited: () => tx('الدعوة لسه متقبلتش. (تجريبي: الحساب ده حالته «مدعوّة»، فمش بيقدر يدخل لسه.)', 'This invitation has not been accepted yet. (Demo: this account is “Invited”, so it cannot sign in yet.)'),
    notMember: () => tx('الإيميل ده مش ضمن فريق هي، فمفيش صلاحية دخول للوحة.', 'This email is not part of the هي team, so it has no dashboard access.'),
    public: () => tx('ده حساب زائرة على الموقع. حسابات الزائرات مش بتدّي صلاحية دخول للوحة الفريق أبدًا.', 'This is a website visitor account. Visitor accounts never grant access to the team dashboard.')
  };
  const showErr = k => { lastErr = k; alertBox.innerHTML = `<b>${tx('مقدرناش ندخّلك', "We couldn't sign you in")}</b><span>${MSG[k]()}</span>`; alertBox.hidden = false; };

  const denied = k => {
    lastErr = k;
    $('#loginView').hidden = true; $('#deniedView').hidden = false;
    $('#deniedP').textContent = MSG[k]();
    $('#rqEmail').value = $('#em').value.trim();
    $('#deniedH').focus();
  };

  const attempt = (email, pw) => {
    if (!email || !pw) return showErr('empty');
    const r = window.HETeam.logIn(email, pw);
    if (r.member) { location.href = 'index.html' + next; return; }
    if (r.error === 'notMember' || r.error === 'public') return denied(r.error);
    showErr(r.error);
  };

  $('#loginForm').addEventListener('submit', e => { e.preventDefault(); attempt($('#em').value, $('#pw').value); });
  document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', () => {
    $('#em').value = b.dataset.demo; $('#pw').value = window.HETeam.DEMO_PW; attempt(b.dataset.demo, window.HETeam.DEMO_PW);
  }));
  $('#backLogin').addEventListener('click', e => {
    e.preventDefault(); $('#deniedView').hidden = true; $('#loginView').hidden = false; alertBox.hidden = true; $('#rqDone').hidden = true; $('#reqForm').hidden = false; $('#em').focus();
  });
  $('#reqForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#rqName').value.trim(), email = $('#rqEmail').value.trim();
    const err = $('#rqErr');
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { err.textContent = tx('اكتبي اسمك وإيميل صحيح.', 'Enter your name and a valid email.'); err.hidden = false; return; }
    err.hidden = true;
    const d = window.HETeam.load();
    d.requests.unshift({ id: 'q' + Date.now(), name, email, why: $('#rqWhy').value.trim(), at: Date.now() });
    d.notifs.unshift({ id: 'n' + Date.now(), type: 'other', sec: 'request', ref: name, at: Date.now(), read: false });
    window.HETeam.save();
    $('#reqForm').hidden = true;
    const ok = $('#rqDone');
    ok.innerHTML = `<b>${tx('طلبك اتسجّل', 'Request recorded')}</b><span>${tx('(تجريبي) هيظهر لمديرة اللوحة في الإشعارات. في النسخة الحقيقية الفريق يحدد هيرد إزاي.', '(Demo) It will appear in the admin’s notifications. In the real version the team decides how to reply.')}</span>`;
    ok.hidden = false;
  });
  window.HE.onChange(() => { if (lastErr && !alertBox.hidden) showErr(lastErr); if (lastErr && !$('#deniedView').hidden) $('#deniedP').textContent = MSG[lastErr](); });
}
