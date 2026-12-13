/* هي Shapes · Team Dashboard demo data.
   DEMO ONLY: every name, email, post, application and number here is invented
   for the prototype. Nothing is sent to a server; changes live in this browser's
   localStorage (key he-team-data-v1) and "Reset demo data" restores this seed.
   Times are relative to now so the demo always reads as current. */
window.HE_DASH_SEED = () => {
  const H = 36e5, D = 864e5, now = Date.now();
  const ago = h => now - h * H;
  const inDays = (d, hh = 18) => { const x = new Date(now + d * D); x.setHours(hh, 0, 0, 0); return x.toISOString().slice(0, 16); };
  const dayStr = d => new Date(now + d * D).toISOString().slice(0, 10);

  /* Sections follow the IA order. Roles are EXAMPLES only (IA p.5): not confirmed. */
  const SECTIONS = ['overview', 'content', 'moderation', 'applications', 'notifications', 'team', 'activity'];
  const roles = {
    admin: { ar: 'مديرة', en: 'Admin', dAr: 'كل الأقسام، وتقدر تضيف أعضاء وتغيّر الصلاحيات.', dEn: 'All sections, can add members and change permissions.' },
    editor: { ar: 'محررة محتوى', en: 'Content editor', dAr: 'الفعاليات والفرص والصفحات.', dEn: 'Events, opportunities and pages.' },
    moderator: { ar: 'مشرفة مجتمع', en: 'Moderator', dAr: 'مراجعة البوستات والبلاغات.', dEn: 'Reviews posts and reports.' }
  };
  const perms = {
    admin: [...SECTIONS],
    editor: ['overview', 'content', 'applications', 'notifications', 'activity'],
    moderator: ['overview', 'moderation', 'notifications', 'activity']
  };

  const team = [
    { id: 't1', name: 'منى عبد الحميد', nameEn: 'Mona Abdelhamid', email: 'mona@team.example', role: 'admin', status: 'active', joined: dayStr(-210), last: ago(1) },
    { id: 't2', name: 'ريم السيد', nameEn: 'Reem Elsayed', email: 'reem@team.example', role: 'editor', status: 'active', joined: dayStr(-160), last: ago(5) },
    { id: 't3', name: 'ياسمين فؤاد', nameEn: 'Yasmin Fouad', email: 'yasmin@team.example', role: 'moderator', status: 'active', joined: dayStr(-120), last: ago(3) },
    { id: 't4', name: 'سارة مجدي', nameEn: 'Sara Magdy', email: 'sara@team.example', role: 'moderator', status: 'active', joined: dayStr(-75), last: ago(26) },
    { id: 't5', name: 'هبة عادل', nameEn: 'Heba Adel', email: 'heba@team.example', role: 'editor', status: 'active', joined: dayStr(-40), last: ago(50) },
    { id: 't6', name: 'نادين حسن', nameEn: 'Nadine Hassan', email: 'nadine@team.example', role: 'editor', status: 'invited', joined: dayStr(-2), last: null }
  ];

  const ev = (id, ar, en, type, mode, d, hh, status, placeAr, placeEn, cap, regs) =>
    ({ id, ar, en, type, mode, date: inDays(d, hh), status, placeAr, placeEn, cap, regs, updated: ago(24 * (Math.abs(d) % 9 + 1)), by: 't2' });
  const events = [
    ev('e1', 'أمانك على السوشيال: إعدادات الخصوصية خطوة بخطوة', 'Safe on social: privacy settings step by step', 'workshop', 'online', 3, 18, 'open', 'أونلاين', 'Online', 60, 41),
    ev('e2', 'قهوة وقيادة: حكايات بنات من طنطا', 'Coffee & leadership: stories from Tanta', 'meetup', 'inperson', 8, 17, 'full', 'طنطا، المكان يُعلن لاحقًا', 'Tanta, venue TBA', 25, 25),
    ev('e3', 'أول CV ليكِ، حتى لو من غير خبرة', 'Your first CV, even with no experience', 'workshop', 'both', 15, 11, 'open', 'طنطا + أونلاين', 'Tanta + online', 40, 18),
    ev('e4', 'دايرة كلام: الضغط والدراسة', 'Talk circle: stress and studying', 'meetup', 'online', 21, 20, 'open', 'أونلاين', 'Online', 30, 9),
    ev('e5', 'إدارة فلوسك الأولى', 'Managing your first money', 'workshop', 'inperson', 29, 12, 'closed', 'طنطا', 'Tanta', 30, 30),
    ev('e6', 'اتكلمي بثقة: مهارات العرض', 'Speak with confidence: presentation skills', 'workshop', 'online', 40, 19, 'open', 'أونلاين', 'Online', 80, 12),
    ev('e7', 'إزاي تعرفي الرسايل المزيفة', 'How to spot fake messages', 'workshop', 'online', -12, 19, 'closed', 'أونلاين', 'Online', 60, 52),
    ev('e8', 'لقاء تعارف مجتمع هي', 'هي community meet & greet', 'meetup', 'inperson', -30, 17, 'closed', 'طنطا', 'Tanta', 35, 33)
  ];

  const op = (id, ar, en, orgAr, orgEn, type, loc, dl, tags, status) =>
    ({ id, ar, en, orgAr, orgEn, type, loc, deadline: dl === null ? '' : dayStr(dl), tags, status, updated: ago(30 + id.charCodeAt(1) * 7), by: 't5' });
  const opps = [
    op('o1', 'مساعدة خدمة عملاء (بدوام جزئي)', 'Customer service assistant (part-time)', 'متجر إلكتروني (مثال)', 'Online store (sample)', 'job', 'online', 12, ['remote', 'flexible', 'noexp'], 'active'),
    op('o2', 'أساسيات التصميم الجرافيكي', 'Graphic design basics', 'أكاديمية تصميم (مثال)', 'Design academy (sample)', 'training', 'tanta', 20, ['noexp'], 'active'),
    op('o3', 'منحة صغيرة لمشروع من البيت', 'Small grant for a home business', 'مبادرة ريادة (مثال)', 'Entrepreneurship initiative (sample)', 'grant', 'tanta', 34, [], 'active'),
    op('o4', 'مدخلة بيانات', 'Data entry clerk', 'مكتب محاسبة (مثال)', 'Accounting office (sample)', 'job', 'cairo', 9, ['accessible'], 'active'),
    op('o5', 'كتابة السيرة الذاتية والمقابلات', 'CV writing & interviews', 'مركز شباب (مثال)', 'Youth centre (sample)', 'training', 'tanta', null, ['noexp'], 'active'),
    op('o6', 'كاتبة محتوى سوشيال ميديا', 'Social media content writer', 'وكالة تسويق (مثال)', 'Marketing agency (sample)', 'job', 'online', 5, ['remote', 'flexible'], 'active'),
    op('o7', 'منحة كورسات برمجة أونلاين', 'Online coding course grant', 'منصة تعليمية (مثال)', 'Learning platform (sample)', 'grant', 'online', -3, ['remote'], 'closed'),
    op('o8', 'التصوير بالموبايل للمشاريع', 'Mobile photography for small businesses', 'استوديو إبداعي (مثال)', 'Creative studio (sample)', 'training', 'tanta', 26, ['accessible'], 'active')
  ];

  /* Pages: List · Edit only (IA). Page editor scope is still to be confirmed. */
  const pg = (id, ar, en, path, introAr, introEn, d) => ({ id, ar, en, path, introAr, introEn, updated: ago(24 * d), by: d % 2 ? 't2' : 't1' });
  const pages = [
    pg('p-home', 'الرئيسية', 'Home', 'index.html', 'هنا الست بتتسمع، وتتبسط، وتتشكل الدنيا بإيديها.', 'Here, women are heard, find joy, and shape the world with their own hands.', 3),
    pg('p-about', 'من نحن', 'About us', 'about.html', 'حكايتنا بدأت من سؤال بسيط: إزاي نخلي كل بنت تلاقي مكانها؟', 'Our story began with a simple question: how can every girl find her place?', 6),
    pg('p-community', 'مجتمع البنات', "Girls' community", 'community.html', 'مجتمعنا.. مساحة لينا كلنا.', 'Our community, a space for all of us.', 9),
    pg('p-labs', 'معامل الأمان الرقمي', 'Digital safety labs', 'labs.html', 'اتدربي على مواقف حقيقية في مساحة آمنة.', 'Practise real situations in a safe space.', 4),
    pg('p-opps', 'الفرص', 'Opportunities', 'opportunities.html', 'وظايف وتدريبات ومنح مختارة ليكِ.', 'Jobs, trainings and grants picked for you.', 12),
    pg('p-events', 'الفعاليات', 'Events', 'events.html', 'ورش ولقاءات، أونلاين وفي طنطا.', 'Workshops and meetups, online and in Tanta.', 2),
    pg('p-safe', 'المساحة الآمنة', 'Safe space', 'safe-space.html', 'اسألي وشاركي باسم مستعار أو من غير اسم.', 'Ask and share with a nickname or anonymously.', 15),
    pg('p-stories', 'القصص', 'Stories', 'stories.html', 'حكايات بنات زيّك.', 'Stories from girls like you.', 20)
  ];

  /* Safe-space posts. queue: new (awaiting first review) | reported. status: pending | kept | hidden */
  const post = (id, queue, nick, nickEn, topicAr, topicEn, ar, en, h, reports = []) =>
    ({ id, queue, nick, nickEn, topicAr, topicEn, ar, en, at: ago(h), reports, status: 'pending', author: 'u-' + id });
  const R = (rAr, rEn, h) => ({ rAr, rEn, at: ago(h) });
  const posts = [
    post('s101', 'new', null, null, 'الدراسة', 'Studying', 'حد عنده نصيحة إزاي أذاكر وأنا بشتغل بعد الضهر؟ بحس إني مش ملحقة.', 'Any advice on studying while working afternoons? I feel I can never catch up.', 1),
    post('s102', 'new', 'فراشة', 'Butterfly', 'ثقة بالنفس', 'Self-confidence', 'أخيرًا قدمت على أول تدريب، وخايفة بس متحمسة!', 'I finally applied for my first training, scared but excited!', 2),
    post('s103', 'new', 'نور', 'Nour', 'الشغل', 'Work', 'في حد في الشغل بيعلق على لبسي كل يوم، أعمل إيه من غير ما أعمل مشكلة؟', 'Someone at work comments on my clothes every day. What can I do without causing trouble?', 4),
    post('s104', 'new', null, null, 'الأمان الرقمي', 'Digital safety', 'جالي لينك على الواتساب بيقول إني كسبت جايزة، أفتحه؟', 'I got a WhatsApp link saying I won a prize. Should I open it?', 7),
    post('s105', 'new', 'سما', 'Sama', 'الأسرة', 'Family', 'أهلي مش موافقين أسافر للتدريب في القاهرة، إزاي أقنعهم؟', "My family won't let me travel to Cairo for a training. How do I convince them?", 11),
    post('s201', 'reported', 'زهرة', 'Zahra', 'عام', 'General', 'البوست ده فيه رقم تليفون وطلب تواصل خاص من حد مش معروف.', 'This post includes a phone number and asks for private contact from an unknown person.', 3,
      [R('معلومات شخصية', 'Personal information', 2), R('محاولة تواصل خاص', 'Private contact attempt', 1)]),
    post('s202', 'reported', null, null, 'الشغل', 'Work', 'رد فيه ألفاظ جارحة لبنت شاركت تجربتها.', 'A reply with hurtful language toward a girl who shared her experience.', 6,
      [R('تنمر أو إساءة', 'Bullying or abuse', 5)]),
    post('s203', 'reported', 'مها', 'Maha', 'الأمان الرقمي', 'Digital safety', 'بوست بيعلن عن كورس مدفوع بلينك خارجي.', 'A post advertising a paid course with an external link.', 20,
      [R('إعلان أو سبام', 'Advertising or spam', 18)]),
    post('s204', 'reported', 'ياسمينة', 'Jasmine', 'الدراسة', 'Studying', 'نصيحة عن جدول مذاكرة، اتبلغ عنها مرة واحدة.', 'Study schedule advice, reported once.', 30,
      [R('سبب آخر', 'Other reason', 28)])
  ];

  /* Applications. Statuses are PROPOSED (need team confirmation). */
  const ja = (id, role, name, contact, city, noteAr, noteEn, h, status = 'new') => ({ id, role, name, contact, city, noteAr, noteEn, at: ago(h), status, responses: [] });
  const join = [
    ja('j1', 'volunteer', 'آية محمود', '01001234567', 'طنطا', 'عندي خبرة في تنظيم الفعاليات في الجامعة.', 'I have experience organising university events.', 2),
    ja('j2', 'mentor', 'د. ليلى منصور', 'laila@mail.example', 'القاهرة', 'استشارية موارد بشرية، ممكن ساعتين في الأسبوع.', 'HR consultant, can give two hours a week.', 5),
    ja('j3', 'member', 'مريم خالد', 'mariam.k@mail.example', 'المحلة', 'عايزة أشارك في ورش الأمان الرقمي.', 'I want to join the digital safety workshops.', 9),
    ja('j4', 'partner', 'مؤسسة نماء (مثال)', 'info@namaa.example', 'طنطا', 'مهتمين نستضيف ورشة في مقرنا.', 'Interested in hosting a workshop at our space.', 22, 'review'),
    ja('j5', 'volunteer', 'دينا شريف', '01112223344', 'طنطا', 'تصميم جرافيك وسوشيال ميديا.', 'Graphic design and social media.', 30, 'review'),
    ja('j6', 'member', 'سلمى إبراهيم', 'salma.i@mail.example', 'كفر الزيات', '', '', 52, 'accepted'),
    ja('j7', 'mentor', 'أ. رانيا فتحي', 'rania@mail.example', 'أونلاين', 'محاسبة، أقدر أساعد في إدارة الفلوس.', 'Accountant, can help with money management.', 75, 'accepted'),
    ja('j8', 'volunteer', 'نهى عصام', '01223344556', 'طنطا', '', '', 120, 'declined')
  ];
  const rg = (id, ev, name, contact, h, status = 'new') => ({ id, ev, name, contact, at: ago(h), status, responses: [] });
  const regs = [
    rg('r1', 'e1', 'هند أشرف', '01098765432', 1),
    rg('r2', 'e3', 'فاطمة الزهراء علي', 'fz.ali@mail.example', 3),
    rg('r3', 'e1', 'نوران طارق', 'nouran@mail.example', 6),
    rg('r4', 'e4', 'مجهولة (اسم مستعار: قمر)', '01155667788', 10),
    rg('r5', 'e6', 'شهد ياسر', 'shahd@mail.example', 20, 'confirmed'),
    rg('r6', 'e3', 'رحمة سامي', '01033445566', 28, 'confirmed'),
    rg('r7', 'e2', 'إسراء نبيل', 'esraa@mail.example', 40, 'waitlist'),
    rg('r8', 'e1', 'جنى حسام', '01277889900', 60, 'confirmed')
  ];

  /* Notifications: previews NEVER include post text (IA flow 14). */
  const nt = (id, type, sec, ref, h, read = false) => ({ id, type, sec, ref, at: ago(h), read });
  const notifs = [
    nt('n1', 'reg', 'regs', 'r1', 1),
    nt('n2', 'app', 'join', 'j1', 2),
    nt('n3', 'report', 'post', 's201', 2),
    nt('n4', 'reg', 'regs', 'r2', 3),
    nt('n5', 'app', 'join', 'j2', 5),
    nt('n6', 'report', 'post', 's202', 5),
    nt('n7', 'other', 'member', 't6', 48),
    nt('n8', 'app', 'join', 'j3', 9, true),
    nt('n9', 'other', 'event', 'e2', 30, true),
    nt('n10', 'report', 'post', 's203', 18, true)
  ];

  /* Activity log. cat: content | moderation | application (IA flow 16) + team. */
  const ac = (id, h, by, cat, act, target, detAr, detEn) => ({ id, at: ago(h), by, cat, act, target, detAr, detEn });
  const activity = [
    ac('a1', 1.5, 't3', 'moderation', 'keep', ['منشور #s099', 'Post #s099'], 'تمت الموافقة على منشور جديد في المساحة الآمنة.', 'A new safe-space post was approved.'),
    ac('a2', 3, 't2', 'content', 'edit', ['أمانك على السوشيال', 'Safe on social'], 'تحديث وصف الفعالية وميعادها.', 'Updated the event description and time.'),
    ac('a3', 6, 't1', 'application', 'respond', ['مؤسسة نماء (مثال)', 'Namaa Foundation (sample)'], 'الحالة اتغيرت إلى: قيد المراجعة.', 'Status changed to: In review.'),
    ac('a4', 9, 't4', 'moderation', 'hide', ['منشور #s097', 'Post #s097'], 'إخفاء منشور فيه بيانات شخصية.', 'Hid a post containing personal data.'),
    ac('a5', 20, 't5', 'content', 'create', ['التصوير بالموبايل للمشاريع', 'Mobile photography for small businesses'], 'إضافة فرصة تدريب جديدة.', 'Added a new training opportunity.'),
    ac('a6', 26, 't3', 'moderation', 'block', ['مستخدمة #u-s090', 'User #u-s090'], 'حظر حساب نشر سبام متكرر.', 'Blocked an account posting repeated spam.'),
    ac('a7', 48, 't1', 'team', 'invite', ['نادين حسن', 'Nadine Hassan'], 'دعوة عضوة جديدة بدور محررة محتوى.', 'Invited a new member as Content editor.'),
    ac('a8', 52, 't1', 'application', 'respond', ['سلمى إبراهيم', 'Salma Ibrahim'], 'الحالة اتغيرت إلى: مقبولة.', 'Status changed to: Accepted.'),
    ac('a9', 70, 't2', 'content', 'edit', ['صفحة من نحن', 'About us page'], 'تعديل مقدمة الصفحة.', 'Edited the page intro.'),
    ac('a10', 96, 't5', 'content', 'edit', ['مدخلة بيانات', 'Data entry clerk'], 'تحديث آخر ميعاد للتقديم.', 'Updated the application deadline.')
  ];

  return { v: 1, SECTIONS, roles, perms, team, events, opps, pages, posts, join, regs, notifs, activity, requests: [] };
};
