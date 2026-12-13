/* هي Shapes · Stories (collection + story details).
   DEMO CONTENT ONLY: these are illustrative stories written for the design, not real women's experiences.
   In the real version every story is published only with explicit consent and shows only the approved name or "Anonymous". */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const L = () => window.HE.lang, N = n => window.HE.num(n);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ANON = { ar: 'مجهولة', en: 'Anonymous' };
  const TOP = { work: ['شغل', 'Work'], safety: ['أمان رقمي', 'Digital safety'], study: ['دراسة', 'Study'], voice: ['صوتي', 'Finding my voice'], start: ['بداية جديدة', 'New beginnings'] };
  const S = [
    { id: 's1', topic: 'work', name: { ar: 'سلمى', en: 'Salma' }, mins: 3, photo: 'story-workshop.webp',
      ar: { t: 'أول مرة أقول «لأ» في الشغل', intro: 'كنت فاكرة إن الموافقة على كل حاجة هي اللي هتخليني موظفة كويسة.', body: ['أول سنة في شغلي كنت بقول «حاضر» على أي طلب، حتى لو مش من شغلي. كنت بخلص متأخر وبرجع البيت مخنوقة.', 'في ورشة عن الحدود في الشغل، سمعت جملة فضلت معايا: «لأ المؤدبة مش قلة احترام». جرّبت أقولها مرة لزميل طلب مني أعمل شغله.', 'استغربت إن محدش زعل. بالعكس، مديرتي قالتلي إنها كانت مستنية أنظّم وقتي.', 'لسه بتعلم، بس بقيت أعرف إن وقتي له قيمة.'] },
      en: { t: 'The first time I said "no" at work', intro: 'I thought agreeing to everything would make me a good employee.', body: ['In my first year at work I said yes to every request, even ones that weren\'t mine. I stayed late and came home exhausted.', 'At a workshop on boundaries at work, one sentence stayed with me: "A polite no is not disrespect." I tried it once with a colleague who asked me to do his task.', 'To my surprise, no one was upset. My manager even told me she had been waiting for me to organise my time.', 'I\'m still learning, but now I know my time has value.'] } },
    { id: 's2', topic: 'safety', name: null, mins: 4, photo: 'cg-hero-phone.webp',
      ar: { t: 'لما حسابي اتسرق', intro: 'رسالة شكلها عادي من صاحبتي كانت البداية.', body: ['جاتلي رسالة من حساب صاحبتي فيها لينك وقالتلي «صوّتيلي». ضغطت من غير تفكير.', 'بعد ساعة لقيت نفسي برا الحساب، وناس بتكلمني إن حد بيطلب منهم فلوس باسمي.', 'افتكرت خطوات اتعلمتها: استرجعت الحساب من الصفحة الرسمية، غيرت كلمة السر، وفعّلت التحقق بخطوتين، ونبّهت صحابي.', 'أصعب حاجة كانت الإحساس بالذنب. النهارده عارفة إن اللي غلط هو اللي سرق، مش أنا.'] },
      en: { t: 'When my account was stolen', intro: 'An ordinary-looking message from my friend was how it started.', body: ['A message came from my friend\'s account with a link: "Vote for me". I tapped it without thinking.', 'An hour later I was locked out, and people told me someone was asking them for money in my name.', 'I remembered steps I had learnt: I recovered the account from the official page, changed my password, turned on two-step verification and warned my friends.', 'The hardest part was the guilt. Today I know the one in the wrong is the person who stole it, not me.'] } },
    { id: 's3', topic: 'study', name: { ar: 'منة', en: 'Menna' }, mins: 3, photo: 'cg-opps.webp',
      ar: { t: 'رجعت للدراسة بعد خمس سنين', intro: 'كنت فاكرة إن الوقت فات، وإني مش هقدر أذاكر تاني.', body: ['بعد الجواز والولاد، الدراسة بقت حلم بعيد. كل ما أفكر فيه أقول «خلاص، كبرت».', 'بدأت بكورس أونلاين صغير، نص ساعة كل يوم بعد ما الولاد يناموا.', 'أول امتحان عديته حسيت إني رجعت أعرف نفسي.', 'لسه الطريق طويل، بس مش لوحدي.'] },
      en: { t: 'Back to studying after five years', intro: 'I thought it was too late, and that I couldn\'t study again.', body: ['After marriage and children, studying became a distant dream. Every time I thought about it I said, "I\'m too old now."', 'I started with a small online course, half an hour a day after the kids were asleep.', 'When I passed my first exam, I felt I was getting to know myself again.', 'The road is still long, but I\'m not alone.'] } },
    { id: 's4', topic: 'voice', name: null, mins: 2, photo: 'j-circle.webp',
      ar: { t: 'أول مرة أتكلم في دايرة', intro: 'كنت بحضر وبسمع بس، لحد يوم ما رفعت إيدي.', body: ['حضرت ٣ لقاءات من غير ما أقول كلمة. كنت خايفة حد يحكم عليّا.', 'في اللقاء الرابع، حد حكى حكاية شبه حكايتي بالظبط. لقيت نفسي برفع إيدي.', 'صوتي كان بيترعش، بس الكل كان بيسمع.', 'من يومها بقيت عارفة إن الكلام بيخفف.'] },
      en: { t: 'The first time I spoke in a circle', intro: 'I used to attend and only listen, until the day I raised my hand.', body: ['I attended three meetups without saying a word. I was afraid of being judged.', 'At the fourth, someone shared a story almost exactly like mine. I found myself raising my hand.', 'My voice was shaking, but everyone was listening.', 'Since then I know that talking makes things lighter.'] } },
    { id: 's5', topic: 'start', name: { ar: 'نادين', en: 'Nadine' }, mins: 3, photo: 'story-table.webp',
      ar: { t: 'مشروع صغير من أوضتي', intro: 'بدأت ببيع حاجات بعملها بإيدي لصحابي.', body: ['كنت بعمل إكسسوارات لنفسي، وصحابي بدأوا يطلبوا مني.', 'خفت أعمل صفحة عشان التعليقات والناس اللي ممكن تضايقني.', 'اتعلمت أظبط الخصوصية وأفصل حسابي الشخصي عن حساب الشغل.', 'النهارده عندي زباين من محافظات تانية، ولسه بشتغل من أوضتي.'] },
      en: { t: 'A small business from my bedroom', intro: 'I started by selling handmade things to my friends.', body: ['I used to make accessories for myself, and my friends started asking for them.', 'I was afraid to open a page because of comments and people who might harass me.', 'I learnt to set my privacy and separate my personal account from my business one.', 'Today I have customers in other governorates, and I still work from my room.'] } },
    { id: 's6', topic: 'safety', name: null, mins: 3, photo: 'j-huddle.webp',
      ar: { t: 'التعليقات مش أنا', intro: 'بوست واحد جاب تعليقات جارحة كتير.', body: ['نزلت فيديو بتكلم فيه عن حلمي، والتعليقات كانت قاسية.', 'قعدت يومين مش عايزة أفتح الموبايل.', 'صاحبتي ساعدتني أعمل سكرين شوت وأبلّغ وأقفل التعليقات.', 'فهمت إن الكلام ده بيقول على اللي كتبه، مش عليّا.'] },
      en: { t: 'The comments are not me', intro: 'One post brought a flood of hurtful comments.', body: ['I posted a video about my dream, and the comments were harsh.', 'For two days I didn\'t want to open my phone.', 'My friend helped me screenshot, report and turn off comments.', 'I understood that those words say something about who wrote them, not about me.'] } }
  ];
  const who = s => s.name ? s.name[L()] : ANON[L()];
  const tName = k => TOP[k][L() === 'ar' ? 0 : 1];
  const read = m => L() === 'ar' ? `${N(m)} دقايق قراءة` : `${m} min read`;
  const card = s => `<li class="st-card"><a href="story.html?id=${s.id}">
      <figure class="st-img"><img src="assets/photos/${s.photo}" alt="" loading="lazy"></figure>
      <div class="st-body"><span class="st-topic">${esc(tName(s.topic))}</span>
        <h3>${esc(s[L()].t)}</h3><p>${esc(s[L()].intro)}</p>
        <span class="st-by">${esc(who(s))} · ${esc(read(s.mins))}</span></div></a></li>`;

  const list = $('#stList');
  if (list) {
    const render = () => { list.innerHTML = S.map(card).join(''); };
    render(); window.HE.onChange(render);
  }

  const page = $('#stPage');
  if (page) {
    const s = S.find(x => x.id === new URLSearchParams(location.search).get('id'));
    if (!s) { $('#stMissing').hidden = false; page.hidden = true; return; }
    const render = () => {
      const x = s[L()];
      document.title = `${x.t} · هي Shapes`;
      $('#stCrumb').textContent = x.t;
      $('#stTopic').textContent = tName(s.topic);
      $('#stH').textContent = x.t;
      $('#stIntro').textContent = x.intro;
      $('#stBy').textContent = `${who(s)} · ${read(s.mins)}`;
      $('#stPhoto').src = 'assets/photos/' + s.photo;
      $('#stText').innerHTML = x.body.map(p => `<p>${esc(p)}</p>`).join('');
      const rel = S.filter(o => o.id !== s.id).sort((a, b) => (b.topic === s.topic) - (a.topic === s.topic)).slice(0, 3);
      $('#stRel').innerHTML = rel.map(card).join('');
    };
    render(); window.HE.onChange(render);
  }
})();
