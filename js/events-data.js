/* هي Shapes · Sample events shared by events.html and event.html.
   DEMO CONTENT ONLY: not real or confirmed events, dates, venues, hosts or availability.
   Dates are relative to today so upcoming events always read as upcoming.
   status: open | full | closed (registration state, shown only on upcoming events). */
window.HE_EVENT_DATA = (() => {
  const host = { ar: 'فريق هي (مثال)', en: 'The هي team (sample)' };
  const guest = { ar: 'ضيفة متخصصة، الاسم يُعلن لاحقًا', en: 'Guest specialist, name to be announced' };
  const D = [
    { id: 'e1', type: 'workshop', mode: ['online'], in: 3, h: [18, 0], dur: 90, status: 'open',
      ar: { t: 'أمانك على السوشيال: إعدادات الخصوصية خطوة بخطوة', sum: 'نمشي سوا على إعدادات الخصوصية، وكل واحدة تطبّق على موبايلها.', place: 'أونلاين', about: 'هنمشي سوا على إعدادات الخصوصية في أشهر التطبيقات، وكل واحدة تطبّق على موبايلها في نفس الوقت.', agenda: ['مين يقدر يشوف حسابك؟', 'إعدادات الخصوصية في التطبيقات الأشهر', 'التحقق بخطوتين', 'أسئلة'], for: 'أي بنت عندها حساب سوشيال، من غير أي خبرة.' },
      en: { t: 'Safe on social: privacy settings step by step', sum: 'We walk through privacy settings together, and everyone applies them on her own phone.', place: 'Online', about: 'We walk through privacy settings on popular apps together, and everyone applies them on her own phone at the same time.', agenda: ['Who can see your account?', 'Privacy settings on popular apps', 'Two-step verification', 'Questions'], for: 'Any girl with a social account, no experience needed.' },
      hosts: [host, guest] },
    { id: 'e2', type: 'meetup', mode: ['inperson'], in: 8, h: [17, 0], dur: 120, status: 'full',
      ar: { t: 'قهوة وقيادة: حكايات بنات من طنطا', sum: 'لقاء دافي نسمع فيه تجارب بنات بدأوا مشاريع ومبادرات.', place: 'طنطا، المكان يُعلن لاحقًا', about: 'لقاء صغير ودافي نسمع فيه تجارب بنات بدأوا مشاريع ومبادرات، ونتكلم عن أول خطوة.', agenda: ['تعارف', 'حكايات قصيرة', 'دواير نقاش صغيرة', 'خطوتك الجاية'], for: 'البنات من ١٦ سنة فأكتر.' },
      en: { t: 'Coffee & leadership: stories from Tanta women', sum: 'A warm meetup to hear from girls who started projects and initiatives.', place: 'Tanta, venue TBA', about: 'A small, warm meetup to hear from girls who started projects and initiatives, and to talk about first steps.', agenda: ['Introductions', 'Short stories', 'Small discussion circles', 'Your next step'], for: 'Girls aged 16 and over.' },
      hosts: [host] },
    { id: 'e3', type: 'workshop', mode: ['inperson', 'online'], in: 15, h: [11, 0], dur: 120, status: 'open',
      ar: { t: 'أول CV ليكِ، حتى لو من غير خبرة', sum: 'ورشة عملية تكتبي فيها سيرتك الذاتية من الصفر.', place: 'حضوري في طنطا وأونلاين', about: 'ورشة عملية تكتبي فيها سيرتك الذاتية من الصفر وتتمرني على أسئلة المقابلة.', agenda: ['إيه اللي بيدوّر عليه صاحب الشغل؟', 'نكتب الـCV سوا', 'تمرين مقابلة'], for: 'الطالبات والخريجات الجداد.' },
      en: { t: 'Your first CV, even with no experience', sum: 'A practical workshop to write your CV from scratch.', place: 'In person in Tanta & online', about: 'A practical workshop to write your CV from scratch and practise interview questions.', agenda: ['What employers look for', 'Write the CV together', 'Interview practice'], for: 'Students and recent graduates.' },
      hosts: [host, guest] },
    { id: 'e4', type: 'meetup', mode: ['online'], in: 21, h: [20, 0], dur: 60, status: 'open',
      ar: { t: 'دايرة كلام: الضغط والدراسة', sum: 'لقاء هادي عن ضغط الدراسة وإزاي كل واحدة بتتعامل معاه.', place: 'أونلاين', about: 'لقاء هادي نتكلم فيه عن ضغط الدراسة وإزاي كل واحدة بتتعامل معاه. الكاميرا اختيارية.', agenda: ['قواعد الدايرة', 'مشاركة اختيارية', 'أفكار بسيطة للتنظيم'], for: 'الطالبات من أي سن.' },
      en: { t: 'Talk circle: stress and studying', sum: 'A calm meetup about study stress and how each of us copes.', place: 'Online', about: 'A calm meetup to talk about study stress and how each of us copes. Camera optional.', agenda: ['Circle guidelines', 'Optional sharing', 'Simple planning ideas'], for: 'Students of any age.' },
      hosts: [host] },
    { id: 'e5', type: 'workshop', mode: ['inperson'], in: 29, h: [12, 0], dur: 90, status: 'closed',
      ar: { t: 'إدارة فلوسك الأولى', sum: 'إزاي تعملي ميزانية بسيطة وتبدئي تحوّشي.', place: 'طنطا، المكان يُعلن لاحقًا', about: 'إزاي تعملي ميزانية بسيطة وتبدئي تحوّشي من مصروفك أو مرتبك.', agenda: ['فلوسك بتروح فين؟', 'جدول ميزانية', 'عادات توفير سهلة'], for: 'أي بنت عايزة تبدأ تنظّم فلوسها.' },
      en: { t: 'Managing your first money', sum: 'How to make a simple budget and start saving.', place: 'Tanta, venue TBA', about: 'How to make a simple budget and start saving from your allowance or salary.', agenda: ['Where does your money go?', 'A budget sheet', 'Easy saving habits'], for: 'Any girl who wants to organise her money.' },
      hosts: [guest] },
    { id: 'e6', type: 'workshop', mode: ['online'], in: 40, h: [19, 0], dur: 90, status: 'open',
      ar: { t: 'اتكلمي بثقة: مهارات العرض', sum: 'تمارين عملية تساعدك تتكلمي قدام الناس بثقة.', place: 'أونلاين', about: 'تمارين عملية تساعدك تتكلمي قدام الناس بثقة، مع ملاحظات لطيفة ومفيدة.', agenda: ['ليه بنتوتر؟', 'تمارين صوت ونفس', 'عرض قصير لكل واحدة'], for: 'أي بنت بتتوتر من الكلام قدام الناس.' },
      en: { t: 'Speak with confidence: presentation skills', sum: 'Practical exercises to speak confidently in front of people.', place: 'Online', about: 'Practical exercises to help you speak confidently in front of people, with kind, useful feedback.', agenda: ['Why we get nervous', 'Voice and breathing exercises', 'A short talk each'], for: 'Any girl who gets nervous speaking in public.' },
      hosts: [guest] },
    /* Past events (archive with recap) */
    { id: 'p1', type: 'workshop', mode: ['online'], in: -12, h: [18, 0], dur: 90, past: true,
      ar: { t: 'إزاي تعرفي الرسايل المزيفة', sum: 'ورشة عن رسايل النصب والروابط المشبوهة.', place: 'أونلاين', about: 'ورشة عن رسايل النصب والروابط المشبوهة وإزاي تتأكدي قبل ما تضغطي.', recap: ['أمثلة لرسايل نصب شائعة', 'قايمة تحقق من ٣ خطوات', 'أسئلة كتير من الحاضرات'], res: 'ملخص الورشة هيتضاف هنا لما يكون جاهز.', agenda: [], for: '' },
      en: { t: 'Spotting fake messages', sum: 'A workshop on scam messages and suspicious links.', place: 'Online', about: 'A workshop on scam messages and suspicious links, and how to check before you tap.', recap: ['Common scam message examples', 'A 3-step checklist', 'Lots of questions from attendees'], res: 'The workshop summary will be added here when ready.', agenda: [], for: '' },
      hosts: [host] },
    { id: 'p2', type: 'meetup', mode: ['inperson'], in: -30, h: [17, 0], dur: 120, past: true,
      ar: { t: 'لقاء تعارف مجتمع هي', sum: 'أول لقاء نتعرف فيه على بعض ونحلم سوا.', place: 'طنطا', about: 'أول لقاء نتعرف فيه على بعض ونتكلم عن اللي محتاجينه من هي.', recap: ['تعارف ولعبة كسر الجليد', 'اقتراحات لمواضيع الورش الجاية', 'صور اللقاء بتتنشر بعد موافقة الحاضرات بس'], res: 'صور وملخص اللقاء هيتضافوا بعد المراجعة.', agenda: [], for: '' },
      en: { t: 'هي community meet & greet', sum: 'Our first meetup to get to know each other.', place: 'Tanta', about: 'Our first meetup to get to know each other and talk about what we need from هي.', recap: ['Introductions and an icebreaker', 'Ideas for upcoming workshops', 'Photos are published only with attendees\' consent'], res: 'Photos and a summary will be added after review.', agenda: [], for: '' },
      hosts: [host] },
    { id: 'p3', type: 'workshop', mode: ['inperson', 'online'], in: -48, h: [11, 0], dur: 120, past: true,
      ar: { t: 'أساسيات المقابلة الشخصية', sum: 'تمرين عملي على أسئلة المقابلة الأشهر.', place: 'حضوري وأونلاين', about: 'تمرين عملي على أسئلة المقابلة الأشهر وإزاي تحكي عن نفسك.', recap: ['تمرين في مجموعات صغيرة', 'نصايح للمقابلات الأونلاين'], res: 'مواد الورشة هتتضاف هنا.', agenda: [], for: '' },
      en: { t: 'Interview basics', sum: 'Hands-on practice with the most common interview questions.', place: 'In person & online', about: 'Hands-on practice with the most common interview questions and how to talk about yourself.', recap: ['Small-group practice', 'Tips for online interviews'], res: 'Workshop materials will be added here.', agenda: [], for: '' },
      hosts: [guest] }
  ];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  D.forEach(e => { e.date = new Date(today); e.date.setDate(e.date.getDate() + e.in); e.date.setHours(e.h[0], e.h[1]); });
  const TXT = {
    ar: { workshop: 'ورشة', meetup: 'لقاء', online: 'أونلاين', inperson: 'حضوري', both: 'حضوري وأونلاين', reg: 'سجّلي حضورك', details: 'التفاصيل', recap: 'شوفي الملخص',
      full: 'العدد اكتمل', closed: 'التسجيل اتقفل', open: 'التسجيل مفتوح', ended: 'انتهت',
      date: 'التاريخ', time: 'الوقت', place: 'المكان', format: 'طريقة الحضور', dur: 'المدة', mins: n => `${window.HE.num(n)} دقيقة`, hosts: 'التقديم', agenda: 'البرنامج', for: 'مناسبة لمين', about: 'عن الفعالية', recapH: 'أبرز اللي حصل', res: 'المواد والصور',
      errName: 'اكتبي اسمك أو اسم مستعار.', errContact: 'اكتبي رقم موبايل أو إيميل صحيح.', errConsent: 'محتاجين موافقتك عشان نبعتلك التأكيد.' },
    en: { workshop: 'Workshop', meetup: 'Meetup', online: 'Online', inperson: 'In person', both: 'In person & online', reg: 'Register to attend', details: 'Details', recap: 'See recap',
      full: 'Fully booked', closed: 'Registration closed', open: 'Registration open', ended: 'Ended',
      date: 'Date', time: 'Time', place: 'Place', format: 'Format', dur: 'Duration', mins: n => `${n} minutes`, hosts: 'Hosted by', agenda: 'Agenda', for: "Who it's for", about: 'About this event', recapH: 'Highlights', res: 'Materials & photos',
      errName: 'Please enter your name or a nickname.', errContact: 'Please enter a valid mobile number or email.', errConsent: 'We need your consent to send your confirmation.' }
  };
  const loc = () => window.HE.lang === 'ar' ? 'ar-EG' : 'en-GB';
  const fmt = (d, o) => new Intl.DateTimeFormat(loc(), o).format(d);
  const modeTxt = e => { const t = TXT[window.HE.lang]; return e.mode.length > 1 ? t.both : t[e.mode[0]]; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return { D, TXT, fmt, modeTxt, esc };
})();
