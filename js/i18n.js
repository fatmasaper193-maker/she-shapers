/* هي Shapes · Language switcher (Arabic RTL default, English LTR)
   Static text: Arabic lives in the HTML, English in data-en attributes.
   Script text: the STR dictionary below. */
window.HE = (() => {
  const STR = {
    ar: {
      title: 'هي Shapes الرئيسية',
      soon: name => `صفحة «${name}» هتتصمم في المرحلة الجاية`,
      pages: { about: 'من نحن', stories: 'القصص', login: 'تسجيل الدخول', safety: 'الأمان الرقمي', rights: 'مركز الحقوق', safe: 'المساحة الآمنة', opps: 'الفرص', member: 'انضمي كعضوة', mentor: 'انضمي كمرشدة', volunteer: 'انضمي كمتطوعة', partner: 'كوني شريكًا', events: 'كل الفعاليات', evDetail: 'تفاصيل الفعالية', team: 'الفريق', labBully: 'معمل التنمر الإلكتروني', labHack: 'معمل اختراق الحسابات', labBlackmail: 'معمل الابتزاز', labFake: 'معمل الصور المفبركة', contact: 'تواصلي معنا', gs: 'Global Shapers Tanta', privacy: 'سياسة الخصوصية', terms: 'الشروط', ghSteps: 'خطوات أمان فورية', ghEvidence: 'احفظي الأدلة', ghAccounts: 'أمّني حساباتك', ghOfficial: 'الجهات الرسمية' },
      type: { workshop: 'ورشة', meetup: 'لقاء' },
      register: 'سجّلي حضورك', details: 'التفاصيل',
      noEvents: 'مفيش فعاليات من النوع ده دلوقتي. جربي فلتر تاني.',
      errName: 'اكتبي اسمك أو اسم مستعار.', errContact: 'اكتبي رقم موبايل أو إيميل صحيح.',
      langSwitched: 'تم التحويل للعربية',
      quickExitTitle: 'الطقس'
    },
    en: {
      title: 'هي Shapes Home',
      soon: name => `The “${name}” page is coming in the next phase`,
      pages: { about: 'About us', stories: 'Stories', login: 'Log in', safety: 'Digital safety', rights: 'Rights hub', safe: 'Safe space', opps: 'Opportunities', member: 'Join as a member', mentor: 'Join as a mentor', volunteer: 'Join as a volunteer', partner: 'Become a partner', events: 'All events', evDetail: 'Event details', team: 'Team', labBully: 'Cyberbullying lab', labHack: 'Account hacking lab', labBlackmail: 'Blackmail lab', labFake: 'Fabricated photos lab', contact: 'Contact us', gs: 'Global Shapers Tanta', privacy: 'Privacy policy', terms: 'Terms', ghSteps: 'Immediate safety steps', ghEvidence: 'Preserve evidence', ghAccounts: 'Secure your accounts', ghOfficial: 'Official authorities' },
      type: { workshop: 'Workshop', meetup: 'Meetup' },
      register: 'Register to attend', details: 'Details',
      noEvents: 'No events of this type right now. Try another filter.',
      errName: 'Please enter your name or a nickname.', errContact: 'Please enter a valid mobile number or email.',
      langSwitched: 'Switched to English',
      quickExitTitle: 'Weather'
    }
  };

  let lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const subs = [];
  const ATTRS = ['aria-label', 'placeholder', 'lang', 'alt'];

  const apply = () => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = html.dataset[lang === 'en' ? 'titleEn' : 'titleAr'] || STR[lang].title;
    document.querySelectorAll('[data-en]').forEach(el => {
      if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.ar;
    });
    ATTRS.forEach(a => {
      const key = 'data-en-' + a;
      document.querySelectorAll(`[${key}]`).forEach(el => {
        const store = 'data-ar-' + a;
        if (!el.hasAttribute(store)) el.setAttribute(store, el.getAttribute(a) || '');
        el.setAttribute(a, lang === 'en' ? el.getAttribute(key) : el.getAttribute(store));
      });
    });
    subs.forEach(fn => { try { fn(lang); } catch (e) { console.error(e); } });
  };

  const setLang = l => {
    lang = l === 'en' ? 'en' : 'ar';
    try { localStorage.setItem('he-lang', lang); } catch (e) {}
    apply();
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lang-toggle]');
    if (!b) return;
    setLang(lang === 'ar' ? 'en' : 'ar');
    const t = document.getElementById('toast');
    if (t) { t.textContent = STR[lang].langSwitched; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1800); }
  });

  if (lang === 'en') apply();

  return {
    get lang() { return lang; },
    t: k => STR[lang][k],
    num: n => lang === 'ar' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n),
    onChange: fn => subs.push(fn),
    refresh: () => apply(),
    setLang
  };
})();
