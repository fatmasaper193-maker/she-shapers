/* هي Shapes · Floating assistant
   Knowledge = approved project docs only (Sitemap/IA & User Flows, Dec 2026) + this site's content.
   Uses Claude through the artifact "sample" capability when available, otherwise a local
   matcher over the same knowledge. It never invents procedures, legal advice or contacts. */
{
  const $ = s => document.querySelector(s);
  const L = () => window.HE.lang;

  /* ---------- Knowledge base ---------- */
  const KB = [
    { id: 'join', k: ['انضم', 'انضمام', 'اشترك', 'عضو', 'عضوة', 'مجتمع', 'اشارك', 'شارك', 'join', 'member', 'community', 'participate', 'sign up'],
      ar: 'تقدري تنضمي لـ هي بأربع أدوار: عضوة، مرشدة، متطوعة، أو شريك لو إنتِ مؤسسة. اختاري الدور من قسم «كوني جزءًا من هي»، والفورم قصير وبيتغير حسب اختيارك. القراءة والمعامل والمساعدة كلها من غير حساب.',
      en: 'You can join هي in one of four roles: member, mentor, volunteer, or partner if you represent an organisation. Pick a role in the “Be part of هي” section; the form is short and adapts to your choice. Reading, the labs and Get Help need no account.', act: ['join'] },
    { id: 'opps', k: ['فرص', 'فرصه', 'تدريب', 'تدريبات', 'وظيفه', 'وظايف', 'وظائف', 'شغل', 'منحه', 'منح', 'كورس', 'opportunit', 'training', 'job', 'work', 'grant', 'course', 'internship'],
      ar: 'قسم «الفرص» فيه وظائف وتدريبات ومنح، وتقدري تفلتري بـ: قريبة مني، عن بُعد، من غير خبرة، ساعات مرنة، ومتاحة لذوات الإعاقة. التصفح من غير حساب، وحفظ الفرصة بس اللي محتاج حساب.',
      en: 'The Opportunities section lists jobs, trainings and grants, with filters for near me, remote, no experience needed, flexible hours, and open to women with disabilities. Browsing needs no account; only saving an opportunity does.', act: ['opps', 'explore'] },
    { id: 'events', k: ['فعاليه', 'فعاليات', 'ورشه', 'ورش', 'لقاء', 'لقاءات', 'ميت اب', 'سجل', 'تسجيل', 'event', 'workshop', 'meetup', 'register'],
      ar: 'الفعاليات ورش ولقاءات، أونلاين أو حضوري. التسجيل من غير حساب: بتكتبي اسمك أو اسم مستعار ووسيلة تواصل، وبيوصلك التأكيد. شوفي قسم «الفعاليات الجاية».',
      en: 'Events are workshops and meetups, online or in person. Registration needs no account: just a name or nickname and a way to reach you, then you get a confirmation. See the “Upcoming events” section.', act: ['events'] },
    { id: 'report', k: ['ابلغ', 'ابلاغ', 'بلاغ', 'بلغ', 'مشكله', 'شكوى', 'اشتكي', 'تحرش', 'مضايقه', 'report', 'problem', 'complain', 'harass'],
      ar: 'لو المشكلة جوه منصة هي: كل منشور ورد في المساحة الآمنة جنبه زرار إبلاغ والفريق بيراجعه. لو بتتعرضي لأذى أونلاين أو في الحقيقة: افتحي «محتاجة مساعدة»، فيها خطوات أمان فورية، إزاي تحفظي الأدلة، تأمين الحسابات والإبلاغ عن المحتوى، والجهات الرسمية. خطوات البلاغ الرسمية بيراجعها الفريق قبل نشرها، فمش هقدر أقولك إجراءات من عندي.',
      en: 'If the problem is on هي itself: every post and reply in the Safe space has a report button, and the team reviews it. If you are facing harm online or offline, open “Need help”: it covers immediate safety steps, preserving evidence, securing accounts and reporting content, and official authorities. Official reporting steps are being verified by the team, so I won’t make up a procedure.', act: ['help', 'safe'] },
    { id: 'safety', k: ['امان', 'أمان', 'رقمي', 'سوشيال', 'حمايه', 'خصوصيه', 'تنمر', 'معمل', 'معامل', 'safety', 'secure', 'cyber', 'bully', 'lab', 'online'],
      ar: 'قسم «الأمان الرقمي» فيه معامل تفاعلية: التنمر الإلكتروني، اختراق الحسابات، الابتزاز، والصور المزيفة بالذكاء الاصطناعي. في كل معمل بتعيشي موقف، تختاري، وتشوفي النتيجة وخطوات الأمان، من غير لوم. نشاطك في المعامل مش بيتسجل.',
      en: 'Digital safety has interactive labs: cyberbullying, account hacking, blackmail, and AI-generated fake photos. Each one walks you through a scenario, a choice, the outcome and safety steps, with no blame. Your lab activity is never stored.', act: ['safety'] },
    { id: 'hack', k: ['اختراق', 'اتهكر', 'هكر', 'اتسرق', 'حسابي', 'باسورد', 'كلمه السر', 'hack', 'hacked', 'password', 'account stolen'],
      ar: 'ابدئي بمعمل «اختراق الحسابات» في الأمان الرقمي، وقسم «أمّني حساباتك وبلّغي عن المحتوى» في صفحة المساعدة. الخطوات التفصيلية بيراجعها الفريق، فبوجهك للمصادر المعتمدة بدل ما أخمّن.',
      en: 'Start with the “Account hacking” lab in Digital safety and the “Secure your accounts and report content” part of the help page. The detailed steps are being verified by the team, so I’m pointing you to the approved resources instead of guessing.', act: ['safety', 'help'] },
    { id: 'blackmail', k: ['ابتزاز', 'بيبتزني', 'صور', 'صوري', 'فضيحه', 'تهديد بالصور', 'blackmail', 'extort', 'sextort', 'my photos'],
      ar: 'اللي بيحصل مش ذنبك. فيه معمل «الابتزاز» في الأمان الرقمي، وصفحة «محتاجة مساعدة» فيها حفظ الأدلة والجهات الرسمية وجهات الدعم. لو حاسة إنك في خطر دلوقتي، كلمي الطوارئ فورًا.',
      en: 'This is not your fault. There’s a “Blackmail” lab in Digital safety, and the “Need help” page covers preserving evidence, official authorities and support contacts. If you feel in danger right now, call emergency services immediately.', act: ['help', 'safety', 'exit'] },
    { id: 'fake', k: ['مزيف', 'مزيفه', 'ذكاء اصطناعي', 'فيك', 'متفبرك', 'ديب فيك', 'fake', 'deepfake', 'ai photo', 'edited'],
      ar: 'معمل «الصور المزيفة بالذكاء الاصطناعي» بيشرح إزاي تتعاملي مع الموقف. خلي بالك: مفيش أداة بتقدر تكشف كل الصور المزيفة بشكل مضمون.',
      en: 'The “AI-generated fake photos” lab explains how to handle the situation. Note that no detection tool can reliably catch every fake image.', act: ['safety', 'help'] },
    { id: 'rights', k: ['حقوق', 'حقي', 'قانون', 'قانوني', 'محامي', 'محاميه', 'مستندات', 'right', 'law', 'legal', 'lawyer'],
      ar: 'مركز الحقوق بيشرح حقوقك حسب الموقف بلغة بسيطة: القانون اللي يخصك، تعملي إيه، المستندات، وتروحي فين، وكل صفحة عليها تاريخ آخر مراجعة. أنا مش بقدر أدي استشارة قانونية، والمعلومات القانونية بيراجعها الفريق قبل الإطلاق.',
      en: 'The Rights hub explains your rights by situation in plain language: the relevant law, what to do, documents needed and where to go, and every page shows a last-checked date. I can’t give legal advice, and legal information is verified by the team before launch.', act: ['rights', 'help'] },
    { id: 'safe', k: ['مساحه امنه', 'المساحه الامنه', 'اسال', 'احكي', 'مجهول', 'اسم مستعار', 'منشور', 'بوست', 'safe space', 'anonymous', 'nickname', 'post', 'ask'],
      ar: 'المساحة الآمنة مكان تسألي أو تحكي فيه باسم مستعار أو من غير اسم. القواعد بتظهرلك قبل أول مشاركة، والمنشورات الجديدة بتتراجع الأول، وأي منشور أو رد تقدري تبلّغي عنه. والإشعارات عمرها ما بتعرض نص المنشور.',
      en: 'The Safe space lets you ask or share under a nickname or anonymously. Rules are shown before your first post, new posts are moderated first, and any post or reply can be reported. Notifications never show the post text.', act: ['safe'] },
    { id: 'account', k: ['حساب', 'اعمل حساب', 'تسجيل دخول', 'دخول', 'لوجين', 'account', 'login', 'log in', 'register account'],
      ar: 'الحساب اختياري. تقدري تقري وتجربي المعامل ومركز الحقوق وصفحة المساعدة والمساحة الآمنة من غير حساب. الحساب محتاجاه لحفظ الفرص، وبعدين لمتابعة التعلم وطلب مرشدة لما يتفتحوا.',
      en: 'An account is optional. You can read, use the labs, the Rights hub, Get Help and the Safe space without one. You need an account to save opportunities, and later to track learning and request a mentor once those open.', act: ['explore'] },
    { id: 'privacy', k: ['خصوصيه', 'بياناتي', 'بيانات', 'بيتسجل', 'تتبع', 'privacy', 'data', 'track', 'stored'],
      ar: 'هي بتطلب أقل بيانات ممكنة. نشاطك في المعامل وصفحة المساعدة مش بيتسجل، والإشعارات مش بتعرض أي نص حساس، وفيه «خروج سريع» في أي وقت.',
      en: 'هي asks for as little data as possible. Activity in the labs and on Get Help is never stored, notifications never show sensitive text, and Quick exit is always available.', act: ['exit'] },
    { id: 'exit', k: ['خروج سريع', 'اخرج بسرعه', 'حد شايفني', 'اقفل', 'quick exit', 'leave fast', 'someone watching'],
      ar: 'دوسي على «خروج سريع» على جنب الشاشة أو جوه صفحة المساعدة، أو اضغطي Esc مرتين ورا بعض. الصفحة بتتقفل فورًا وبتروح لصفحة عادية.',
      en: 'Tap “Quick exit” at the side of the screen or inside the help panel, or press Esc twice in a row. The page clears immediately and goes to a neutral site.', act: ['exit'] },
    { id: 'about', k: ['مين', 'انتو', 'هي شيبس', 'عن هي', 'global shapers', 'شيبرز', 'about he', 'about the platform', 'who are you', 'what is he shapes', 'هي shapes'],
      ar: 'هي Shapes منصة عربية لتمكين البنات والستات، مبادرة من Global Shapers Tanta Hub: مهارات وفرص، حقوق بلغة بسيطة، أمان رقمي، ومجتمع آمن.',
      en: 'هي Shapes is an Arabic-first platform empowering girls and women, an initiative by Global Shapers Tanta Hub: skills and opportunities, rights in plain language, digital safety, and a safe community.', act: ['explore'] },
    { id: 'mentor', k: ['مرشده', 'ارشاد', 'منتور', 'mentor', 'mentorship', 'coach'],
      ar: 'تقدري تقدمي كمرشدة من قسم «كوني جزءًا من هي». خدمة طلب جلسة مع مرشدة جاية في إصدار لاحق، وهتحتاج حساب.',
      en: 'You can apply as a mentor in “Be part of هي”. Requesting a session with a mentor is coming in a later release and will need an account.', act: ['join'] },
    { id: 'learn', k: ['اتعلم', 'دروس', 'تعلم', 'مهارات', 'learn', 'lesson', 'skill'],
      ar: 'دلوقتي عندك الورش في الفعاليات والتدريبات في قسم الفرص. الدروس القصيرة حسب المهارة جاية في إصدار لاحق.',
      en: 'For now there are workshops in Events and trainings in Opportunities. Short lessons by skill are coming in a later release.', act: ['events', 'opps'] },
    { id: 'stories', k: ['قصه', 'قصص', 'حكايه', 'story', 'stories'],
      ar: 'صفحة القصص منفصلة. أي قصة بتتنشر بموافقة صريحة، والفريق بيراجعها، وتقدري تطلبي سحبها في أي وقت.',
      en: 'Stories have their own page. Every story is published only with explicit consent, reviewed by the team, and can be withdrawn on request.', act: [] },
    { id: 'partner', k: ['شريك', 'شراكه', 'مؤسسه', 'رعايه', 'partner', 'organisation', 'organization', 'sponsor'],
      ar: 'لو بتمثلي مؤسسة، اختاري دور «شريك» في قسم الانضمام. بنعرض الشركاء على الموقع بعد تأكيد الشراكة رسميًا بس.',
      en: 'If you represent an organisation, choose the “Partner” role in the Join section. Partners appear on the site only after the partnership is officially confirmed.', act: ['join'] },
    { id: 'contact', k: ['تواصل', 'رقم', 'ايميل', 'تليفون', 'كلمكم', 'contact', 'email', 'phone', 'reach you'],
      ar: 'بيانات التواصل الرسمية لسه بيأكدها الفريق، فمش هقدر أديكي رقم أو إيميل دلوقتي. لو محتاجة دعم، صفحة «محتاجة مساعدة» فيها الجهات المعتمدة.',
      en: 'Official contact details are still being confirmed by the team, so I can’t share a number or email yet. If you need support, the “Need help” page lists the approved resources.', act: ['help'] },
    { id: 'emergency', k: ['طوارئ', 'نجده', 'اسعاف', 'رقم الطوارئ', 'emergency', 'police', 'ambulance'],
      ar: 'أرقام الطوارئ موجودة في صفحة «محتاجة مساعدة». الموقع مش خدمة طوارئ، فلو في خطر دلوقتي كلمي الطوارئ فورًا.',
      en: 'Emergency numbers are on the “Need help” page. This site is not an emergency service, so if you are in danger now, call emergency services immediately.', act: ['help', 'exit'] }
  ];
  const CRISIS = ['انتحار', 'انتحر', 'اموت نفسي', 'أموت نفسي', 'اذي نفسي', 'أذي نفسي', 'بيضربني', 'ضربني', 'اغتصاب', 'اعتداء', 'بيهددني', 'هيقتلني', 'في خطر', 'خطر دلوقتي', 'suicide', 'kill myself', 'hurt myself', 'he hits me', 'beating me', 'rape', 'assault', 'threatening me', 'in danger'];

  const ACTIONS = {
    help: { ar: 'افتحي «محتاجة مساعدة»', en: 'Open “Need help”', run: () => window.HEUI.openHelp() },
    exit: { ar: 'خروج سريع', en: 'Quick exit', run: () => window.HEUI.quickExit() },
    join: { ar: 'روحي لقسم الانضمام', en: 'Go to Join', run: () => nav('join.html') },
    events: { ar: 'شوفي الفعاليات', en: 'See events', run: () => nav('events.html') },
    explore: { ar: 'اكتشفي مساحتك', en: 'Explore your space', run: () => go('#explore') },
    opps: { ar: 'قسم الفرص', en: 'Opportunities', run: () => nav('opportunities.html') },
    safety: { ar: 'معامل الأمان الرقمي', en: 'Digital safety labs', run: () => nav('labs.html') },
    rights: { ar: 'مركز الحقوق', en: 'Rights hub', run: () => nav('rights.html') },
    safe: { ar: 'المساحة الآمنة', en: 'Safe space', run: () => nav('safe-space.html') }
  };
  const go = sel => { closePanel(); const t = document.querySelector(sel); if (t) t.scrollIntoView({ behavior: 'smooth' }); else location.href = 'index.html' + sel; };
  const nav = u => { closePanel(); location.href = u; };
  const soon = p => window.HEUI.say(window.HE.t('soon')(window.HE.t('pages')[p]));

  const UI = {
    ar: { hello: 'أهلًا! أنا مساعدة هي. اسأليني عن الفرص والفعاليات، إزاي تنضمي، الأمان الرقمي، أو تلاقي دعم فين.', note: 'مش خدمة طوارئ ومش بديل عن مختص. لو في خطر دلوقتي كلمي الطوارئ.', tipsT: 'نصايح سريعة', suggT: 'أسئلة مقترحة', tips: ['اسألي بكلامك العادي، بالعربي أو الإنجليزي.', 'مش لازم تكتبي اسمك أو أي بيانات شخصية.', 'دوسي Esc مرتين على الكمبيوتر للخروج فورًا.'], sugg: ['إزاي أقدر أبلغ عن مشكلة؟', 'ألاقي فرص التدريب فين؟', 'إزاي أنضم للمجتمع؟', 'إيه هي المساحة الآمنة؟', 'لازم أعمل حساب؟'], dunno: 'السؤال ده مش موجود في المعلومات المعتمدة عندي، ومش عايزة أخمّن. جربي صفحة «محتاجة مساعدة» أو اسأليني بطريقة تانية.', crisis: 'سلامتك أهم حاجة. لو في خطر دلوقتي، كلمي الطوارئ فورًا. أرقام الطوارئ وخطوات الأمان الفورية والجهات الرسمية في صفحة «محتاجة مساعدة». ولو حد ممكن يشوف شاشتك، استخدمي «خروج سريع».', modeAI: 'بترد بالذكاء الاصطناعي من معلومات هي المعتمدة بس', modeLocal: 'بترد من معلومات هي المعتمدة', typing: 'بتكتب…', you: 'إنتِ', bot: 'مساعدة هي', err: 'حصلت مشكلة بسيطة، فرديت من المعلومات المحفوظة.' },
    en: { hello: 'Hi! I’m the هي assistant. Ask me about opportunities and events, how to join, digital safety, or where to find support.', note: 'Not an emergency service or a substitute for a professional. If you are in danger now, call emergency services.', tipsT: 'Quick tips', suggT: 'Suggested questions', tips: ['Ask in your own words, in Arabic or English.', 'You don’t need to share your name or personal details.', 'On a computer, press Esc twice to leave instantly.'], sugg: ['How can I report a problem?', 'Where can I find training opportunities?', 'How do I join the community?', 'What is the Safe space?', 'Do I need an account?'], dunno: 'That isn’t covered by my approved information, and I don’t want to guess. Try the “Need help” page, or ask me another way.', crisis: 'Your safety comes first. If you are in danger now, call emergency services immediately. Emergency numbers, immediate safety steps and official authorities are on the “Need help” page. If someone might see your screen, use Quick exit.', modeAI: 'AI answers from هي’s approved info only', modeLocal: 'Answers from هي’s approved info', typing: 'Typing…', you: 'You', bot: 'هي assistant', err: 'Something went wrong, so I answered from saved information.' }
  };
  const U = () => UI[L()];

  /* ---------- Matching ---------- */
  const norm = s => s.toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[؟?!.,،]/g, ' ').replace(/\s+/g, ' ').trim();
  const isAr = s => /[؀-ۿ]/.test(s);
  const crisis = q => { const n = norm(q); return CRISIS.some(w => n.includes(norm(w))); };
  const local = q => {
    const n = ' ' + norm(q) + ' ';
    let best = null, score = 0;
    KB.forEach(e => {
      const sc = e.k.reduce((a, w) => { const k = norm(w); const hit = k.length < 4 ? new RegExp('(^|\\s)(و|ب|ل|ف)?(ال)?' + k + '(\\s|$)').test(n) : n.includes(k); return a + (hit ? k.length : 0); }, 0);
      if (sc > score) { score = sc; best = e; }
    });
    return score >= 3 ? best : null;
  };

  /* ---------- Claude (sample capability), optional ---------- */
  let sample = null;
  const tryUse = async () => {
    try { if (window.claude && window.claude.use) sample = await window.claude.use('sample'); } catch (e) { sample = null; }
    setMode();
  };
  const kbText = () => KB.map(e => `[${e.id}] AR: ${e.ar}\nEN: ${e.en}\nactions: ${e.act.join(',') || 'none'}`).join('\n\n');
  const SYS = `You are "مساعدة هي" (the هي assistant) on the هي Shapes website, an Arabic-first women's empowerment platform by Global Shapers Tanta Hub.
Answer ONLY using the APPROVED KNOWLEDGE below. Rules:
- Never invent reporting procedures, legal advice, emergency or support phone numbers, emails, addresses, partners, statistics, dates or features. If the knowledge doesn't cover it, say so briefly and point to the "Need help" page (action "help").
- If the person may be in danger or describes abuse, self-harm or threats: tell them to contact emergency services now, and include actions "help" and "exit". Emergency numbers are only on the Need help page.
- Be warm, short (max 80 words), no lists longer than 4 items, no judgement or blame. Use friendly Egyptian Arabic if the user writes Arabic, otherwise English.
- Reply with JSON only: {"reply": "...", "actions": ["..."]} where actions are from: help, exit, join, events, explore, opps, safety, rights, safe (max 3).

APPROVED KNOWLEDGE:
${kbText()}`;

  const askClaude = async (history, langOut) => {
    const msgs = history.slice(-8).map(m => ({ role: m.who === 'me' ? 'user' : 'assistant', content: m.text }));
    msgs[msgs.length - 1].content += `\n\n(Reply language: ${langOut === 'ar' ? 'Arabic' : 'English'}. JSON only.)`;
    const input = [{ role: 'user', content: SYS + '\n\nConversation follows. Answer the last user message.' }, { role: 'assistant', content: '{"reply": "تمام", "actions": []}' }, ...msgs];
    const res = await sample(input, { modelTier: 'quick', cache: false });
    const m = String(res.text || '').match(/\{[\s\S]*\}/);
    if (!m) throw new Error('no json');
    const j = JSON.parse(m[0]);
    if (!j.reply) throw new Error('empty');
    return { text: String(j.reply), act: (Array.isArray(j.actions) ? j.actions : []).filter(a => ACTIONS[a]).slice(0, 3) };
  };

  /* ---------- UI ---------- */
  const fab = $('#aiFab'), panel = $('#aiPanel'), log = $('#aiLog'), form = $('#aiForm'), input = $('#aiInput'), modeEl = $('#aiMode');
  modeEl.removeAttribute('data-en');
  const history = [];
  let busy = false, started = false;

  const setMode = () => { modeEl.textContent = sample ? U().modeAI : U().modeLocal; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const scroll = () => { log.scrollTop = log.scrollHeight; };

  const addMsg = (who, text, act = [], urgent = false, lg = null) => {
    const row = el('div', 'msg msg--' + who + (urgent ? ' msg--urgent' : ''));
    const ml = lg || (who === 'me' ? (isAr(text) ? 'ar' : 'en') : L());
    row.setAttribute('dir', ml === 'ar' ? 'rtl' : 'ltr'); row.setAttribute('lang', ml);
    const sr = el('span', 'sr-only', (who === 'me' ? U().you : U().bot) + ': ');
    const b = el('p', null, text);
    b.prepend(sr);
    row.appendChild(b);
    if (act.length) {
      const bar = el('div', 'msg-acts');
      act.forEach(a => { const x = el('button', 'chip-btn' + (a === 'exit' ? ' chip-btn--exit' : a === 'help' ? ' chip-btn--help' : ''), ACTIONS[a][L()]); x.type = 'button'; x.addEventListener('click', ACTIONS[a].run); bar.appendChild(x); });
      row.appendChild(bar);
    }
    log.appendChild(row);
    if (who !== 'sys') history.push({ who, text });
    scroll();
  };

  const welcome = () => {
    log.innerHTML = '';
    history.length = 0;
    addMsg('bot', U().hello);
    const n = el('div', 'ai-note'); n.textContent = U().note; log.appendChild(n);
    const tips = el('div', 'ai-tips');
    tips.appendChild(el('b', null, U().tipsT));
    const ul = el('ul'); U().tips.forEach(t => ul.appendChild(el('li', null, t))); tips.appendChild(ul);
    log.appendChild(tips);
    log.appendChild(el('p', 'ai-sugg-t', U().suggT));
    const s = el('div', 'ai-sugg');
    U().sugg.forEach(q => { const b = el('button', 'sugg', q); b.type = 'button'; b.addEventListener('click', () => send(q)); s.appendChild(b); });
    log.appendChild(s);
  };

  const send = async q => {
    q = q.trim();
    if (!q || busy) return;
    busy = true;
    addMsg('me', q);
    input.value = '';
    const langOut = isAr(q) ? 'ar' : 'en';
    const R = UI[langOut];
    if (crisis(q)) { addMsg('bot', R.crisis, ['help', 'exit'], true, langOut); busy = false; return; }
    const typing = el('div', 'msg msg--bot msg--typing', R.typing); log.appendChild(typing); scroll();
    let out = null;
    if (sample) {
      try { out = await askClaude(history, langOut); }
      catch (e) { if (e && e.code === 'not_granted') { sample = null; setMode(); } }
    }
    if (!out) {
      const hit = local(q);
      out = hit ? { text: hit[langOut], act: hit.act } : { text: R.dunno, act: ['help'] };
    }
    typing.remove();
    addMsg('bot', out.text, out.act, false, langOut);
    busy = false;
    input.focus();
  };

  const openPanel = () => {
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('open'));
    fab.setAttribute('aria-expanded', 'true');
    fab.classList.add('is-open');
    if (!started) { started = true; welcome(); tryUse(); }
    setTimeout(() => input.focus(), 80);
  };
  function closePanel() {
    panel.classList.remove('open');
    fab.setAttribute('aria-expanded', 'false');
    fab.classList.remove('is-open');
    setTimeout(() => { panel.hidden = true; }, 200);
  }
  fab.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel()));
  $('#aiClose').addEventListener('click', () => { closePanel(); fab.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden && !document.querySelector('.sheet.open')) closePanel(); });

  window.HE.onChange(() => { setMode(); if (started && history.length <= 1) welcome(); });
}
