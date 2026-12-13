/* هي Shapes · Team Dashboard store + team login (DEMO).
   Separate from the public visitor accounts (HEAuth in main.js): different
   storage keys, different people. A public account NEVER gets dashboard access.
   No backend is connected: data and session live in this browser only.
   Replace load/save/logIn with the real API when the backend exists. */
window.HETeam = (() => {
  const DK = 'he-team-data-v1', SK = 'he-team-session';
  const DEMO_PW = 'Team2026'; // demo only, shown on the login screen
  let data = null;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const load = () => {
    if (data) return data;
    data = read(DK);
    if (!data || data.v !== 1) { data = window.HE_DASH_SEED(); save(); }
    return data;
  };
  const save = () => { try { localStorage.setItem(DK, JSON.stringify(data)); } catch (_) {} };
  const reset = () => { data = window.HE_DASH_SEED(); save(); return data; };
  const member = () => { const s = read(SK); if (!s) return null; return load().team.find(m => m.id === s.id && m.status === 'active') || null; };
  const isPublicAccount = email => { const u = read('he-demo-users') || {}; return !!u[email] || email === 'salma.ahmed@example.com'; }; // the site's demo visitor account

  /* Flow 10: Team Login → Authenticate → Authorized member? → Overview | Access denied */
  const logIn = (email, pw) => {
    email = String(email || '').trim().toLowerCase();
    const m = load().team.find(x => x.email === email);
    if (!m) return { error: isPublicAccount(email) ? 'public' : 'notMember' };
    if (m.status !== 'active') return { error: 'invited' };
    if (pw !== DEMO_PW) return { error: 'invalid' };
    m.last = Date.now(); save();
    try { localStorage.setItem(SK, JSON.stringify({ id: m.id, at: Date.now() })); } catch (_) {}
    return { member: m };
  };
  const logOut = () => { try { localStorage.removeItem(SK); } catch (_) {} };
  const can = (m, sec) => !!m && (load().perms[m.role] || []).includes(sec);

  return { load, save, reset, member, logIn, logOut, can, DEMO_PW };
})();
