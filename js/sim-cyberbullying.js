/* هي Shapes · Cyberbullying simulation (fictional story).
   Recommendations come from the approved lab content (save evidence, don't reply,
   control who can reach you, report, tell someone you trust, look after yourself,
   report officially if there are threats). Support numbers keep their verification status. */
(() => {
  const { esc, tx } = window.HESim;
  const NOOR = 'assets/chars/c01.webp', MARIAM = 'assets/chars/c06.webp';
  const A = (ar, en) => ({ ar, en });

  /* ---------- phone building blocks ---------- */
  const bar = c => `<div class="ph-status" aria-hidden="true"><span>${c.L === 'ar' ? '٨:١٥' : '8:15'}</span><span class="ph-sig"><i></i><i></i><i></i></span></div>`;
  const av = (name, img, tone) => img ? `<span class="ph-av"><img src="${img}" alt=""></span>` : `<span class="ph-av ph-av--${tone || 'grey'}" aria-hidden="true">${esc(name.replace(/[@_.]/g, '')[0].toUpperCase())}</span>`;
  const drawing = `<svg class="ph-art" viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" fill="#FFF4E6"/><circle cx="250" cy="52" r="26" fill="#FFB703"/><path d="M0 170c50-30 90-28 140-8s110 22 180-14v72H0z" fill="#2EC4B6" opacity=".55"/><path d="M0 190c60-22 120-20 170-4s100 14 150-6v40H0z" fill="#7B3FA8" opacity=".5"/><g transform="translate(110 70)"><path d="M0 110V20" stroke="#4B1D72" stroke-width="4"/><path d="M0 70c-18-6-28-18-30-30 16 2 26 12 30 30z" fill="#2EC4B6"/><g fill="#FF6B8B"><circle cx="0" cy="-2" r="14"/><circle cx="-18" cy="10" r="14"/><circle cx="18" cy="10" r="14"/><circle cx="-11" cy="30" r="14"/><circle cx="11" cy="30" r="14"/></g><circle cx="0" cy="15" r="11" fill="#FFB703"/></g><g transform="translate(200 100)"><path d="M0 90V20" stroke="#4B1D72" stroke-width="4"/><g fill="#FF9CBB"><circle cx="0" cy="8" r="11"/><circle cx="-13" cy="18" r="11"/><circle cx="13" cy="18" r="11"/><circle cx="0" cy="30" r="11"/></g><circle cx="0" cy="19" r="8" fill="#B04AA8"/></g></svg>`;
  const app = (c, title, sub) => `<div class="ph-app"><span class="ph-app-t">${esc(title)}</span>${sub ? `<span class="ph-app-s">${esc(sub)}</span>` : ''}</div>`;
  const cmt = (c, o, i) => `<li class="ph-cmt${o.mine ? ' ph-cmt--mine' : ''}" style="--d:${i}"><span ${o.hot ? `data-hot="${o.hot}"` : ''} class="ph-cmt-in">${av(o.u, o.img, o.tone)}<span class="ph-cmt-b"><b dir="ltr">${esc(o.u)}</b> <span>${esc(tx(o.t))}</span><small${o.hotT ? ` data-hot="${o.hotT}"` : ''}>${esc(tx(o.when))}</small></span></span></li>`;
  const toast = (c, t) => `<div class="ph-toast" role="status"><span class="ph-toast-ic" aria-hidden="true">🔔</span><span>${esc(tx(t))}</span></div>`;

  const COMMENTS = [
    { u: 'mariam.s', img: MARIAM, t: A('تحفة يا نور 😍 كمّلي!', 'Beautiful, Noor 😍 keep going!'), when: A('٨ دقايق', '8m'), hot: 'friend' },
    { u: 'user_8841', tone: 'grey', t: A('إيه ده؟ عيّل في ابتدائي يرسم أحسن من كده 😂', 'What is this? A primary-school kid draws better 😂'), when: A('٦ دقايق', '6m'), hot: 'c1' },
    { u: 'dhk.zone', tone: 'grey', t: A('بطّلي تنزّلي حاجات محدش عايزها، وبطّلي تنزّلي وشك كمان', "Stop posting things nobody wants. And your face too"), when: A('٤ دقايق', '4m'), hot: 'acc' },
    { u: 'user_8841', tone: 'grey', t: A('😂😂😂 مستوى', '😂😂😂 the level'), when: A('دقيقتين', '2m'), hotT: 'time' }
  ];
  const post = (c, opts = {}) => `${bar(c)}${app(c, c.L === 'ar' ? 'بوستات' : 'Posts', '')}
    ${opts.toast ? toast(c, opts.toast) : ''}
    <article class="ph-post">
      <header>${av('noor', NOOR)}<b dir="ltr">noor.draws</b></header>
      ${drawing}
      <p class="ph-likes">♥ ${c.L === 'ar' ? '٤٨ إعجاب' : '48 likes'}</p>
      <p class="ph-cap"><b dir="ltr">noor.draws</b> ${esc(c.L === 'ar' ? 'أول مرة أنزّل رسمة من رسوماتي 🎨 قولولي رأيكم' : 'First time sharing one of my drawings 🎨 tell me what you think')}</p>
      ${opts.closed ? `<p class="ph-closed">${esc(c.L === 'ar' ? '🔒 التعليقات مقفولة على البوست ده' : '🔒 Comments are turned off for this post')}</p>`
        : `<ul class="ph-cmts">${(opts.comments || COMMENTS).map((o, i) => cmt(c, opts.hot ? o : Object.assign({}, o, { hot: null, hotT: null }), i)).join('')}</ul>`}
    </article>${opts.after || ''}`;

  const bubble = (c, o, i) => `<li class="ph-b ph-b--${o.me ? 'out' : 'in'}" style="--d:${i}">${o.me ? '' : av(o.who, o.img, o.tone)}<div>${o.me ? '' : `<b>${esc(tx(o.whoN || o.who))}</b>`}${o.pic ? `<span class="ph-pic">${o.pic}</span>` : ''}${o.t ? `<p>${esc(tx(o.t))}</p>` : ''}<small>${esc(tx(o.when || ''))}</small></div></li>`;
  const chat = (c, head, msgs, extra = '') => `${bar(c)}<div class="ph-chat-h">${head}</div><ul class="ph-chat">${msgs.map((m, i) => bubble(c, m, i)).join('')}</ul>${extra}`;
  const meme = `<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="8" fill="#FFF4E6"/><g transform="translate(55 22) scale(.5)"><path d="M0 110V20" stroke="#4B1D72" stroke-width="5"/><g fill="#FF6B8B"><circle cx="0" cy="-2" r="14"/><circle cx="-18" cy="10" r="14"/><circle cx="18" cy="10" r="14"/><circle cx="-11" cy="30" r="14"/><circle cx="11" cy="30" r="14"/></g></g><text x="112" y="58" font-size="30">😂</text></svg>`;

  const groupHead = c => `<span class="ph-grp" aria-hidden="true">📚</span><div><b>${esc(c.L === 'ar' ? 'شلة تالتة تاني' : 'Class 3B crew')}</b><small>${esc(c.L === 'ar' ? '٢٩ عضو' : '29 members')}</small></div>`;
  const groupMsgs = c => {
    const m = [
      { who: 'K', whoN: A('كريم', 'Karim'), tone: 'blue', pic: meme, t: A('الفنانة بتاعتنا يا جماعة 😂', 'Our "artist", everyone 😂'), when: A('٩:٠٢ م', '9:02 pm') },
      { who: 'S', whoN: A('سارة', 'Sara'), tone: 'pink', t: A('😂😂😂', '😂😂😂'), when: A('٩:٠٣ م', '9:03 pm') },
      { who: 'Y', whoN: A('يوسف', 'Youssef'), tone: 'green', t: A('حد يقولها تبطّل بقى', 'Someone tell her to stop already'), when: A('٩:٠٣ م', '9:03 pm') }
    ];
    if (c.flags.replied) m.push({ who: 'K', whoN: A('كريم', 'Karim'), tone: 'blue', t: A('وشوفوا ردها كمان، اتعصبت 🔥 (سكرين شوت)', 'And look at her reply, she lost it 🔥 (screenshot)'), when: A('٩:٠٤ م', '9:04 pm') });
    if (c.flags.noEvidence) m.push({ who: 'K', whoN: A('كريم', 'Karim'), tone: 'blue', t: A('مسحت البوست 😂 بس أنا محتفظ بنسخة', 'She deleted it 😂 but I kept a copy'), when: A('٩:٠٤ م', '9:04 pm') });
    return m;
  };
  const dmBanner = c => `<div class="ph-dm" style="--d:5">${av('m', MARIAM)}<div><b>${esc(c.L === 'ar' ? 'مريم' : 'Mariam')}</b><p>${esc(c.L === 'ar' ? 'نور، إنتِ كويسة؟ شفت اللي في الجروب 💜' : 'Noor, are you okay? I saw the group 💜')}</p></div></div>`;

  const threatHead = c => `${av('x', null, 'dark')}<div><b dir="ltr">x_watcher_0</b><small>${esc(c.L === 'ar' ? 'طلب رسالة · حساب جديد، مفيش متابعين' : 'Message request · new account, no followers')}</small></div>`;
  const THREATS = [
    { who: 'x', tone: 'dark', whoN: 'x_watcher_0', t: A('إنتِ فاكرة نفسك فنانة؟', 'You think you\'re an artist?'), when: A('الأحد', 'Sunday') },
    { who: 'x', tone: 'dark', whoN: 'x_watcher_0', t: A('محدش بيحبك على فكرة', 'Nobody likes you, by the way'), when: A('الإتنين', 'Monday') },
    { who: 'x', tone: 'dark', whoN: 'x_watcher_0', t: A('هنزّل كل رسوماتك وأفضحك في المدرسة كلها', "I'll post all your drawings and humiliate you in front of the whole school"), when: A('النهارده', 'Today') }
  ];
  const sysNote = (t, kind = '') => `<p class="ph-sys ${kind}">${esc(t)}</p>`;
  const shot = c => `<div class="ph-flash" aria-hidden="true"></div><div class="ph-toast ph-toast--ok" role="status"><span class="ph-toast-ic" aria-hidden="true">📸</span><span>${esc(c.L === 'ar' ? 'اتحفظت سكرين شوت في الصور' : 'Screenshot saved to Photos')}</span></div>`;

  const S = {
    title: A('محاكاة: التنمر الإلكتروني', 'Simulation: cyberbullying'),
    start: 'start',
    steps: [A('الموقف', 'The situation'), A('افهمي اللي بيحصل', 'Understand what\'s happening'), A('القرار الأول', 'First decision'), A('جروب الفصل', 'The group chat'), A('رسايل متكررة', 'Repeated messages'), A('اللي اتعلمتيه', 'What you learned')],
    people: { noor: { name: A('نور', 'Noor'), img: NOOR }, mariam: { name: A('مريم', 'Mariam'), img: MARIAM } },
    nodes: {
      start: { id: 'start', type: 'intro', next: 'intro',
        title: A('نور نزّلت أول رسمة ليها… وبعدين؟', 'Noor shared her first drawing… and then?'),
        text: A('هتعيشي موقف خيالي مع نور، وفي كل مرحلة هتختاري تعملي إيه. مفيش اختيار يعاقبك: كل اختيار هتشوفي نتيجته وتعرفي الأأمن.', "You'll live a fictional situation with Noor and choose what to do at each stage. No choice is punished: you'll see where each one leads and learn the safest option."),
        meta: [A('٣ قرارات · حوالي ٥ دقايق', '3 decisions · about 5 minutes'), A('من غير حساب، ومحدش بيشوف اختياراتك', 'No account needed, and nobody sees your choices')],
        note: A('المحاكاة فيها تعليقات جارحة (خيالية) وتهديد في رسالة.', 'The simulation includes hurtful (fictional) comments and a threatening message.'),
        screen: c => `${bar(c)}<div class="ph-lock"><p class="ph-lock-t">${c.L === 'ar' ? '٨:١٥' : '8:15'}</p><p class="ph-lock-d">${esc(c.L === 'ar' ? 'الخميس' : 'Thursday')}</p>
          <div class="ph-note" style="--d:1"><b>${esc(c.L === 'ar' ? 'بوستات' : 'Posts')}</b><p>${esc(c.L === 'ar' ? 'user_8841 علّق على رسمتك' : 'user_8841 commented on your drawing')}</p></div>
          <div class="ph-note" style="--d:2"><b>${esc(c.L === 'ar' ? 'بوستات' : 'Posts')}</b><p>${esc(c.L === 'ar' ? '+٣ تعليقات جديدة' : '+3 new comments')}</p></div></div>` },
      intro: { id: 'intro', type: 'scene', step: 0, next: 'explore',
        title: A('أول رسمة', 'The first drawing'),
        text: A('دي نور، عندها ١٧ سنة وبتحب الرسم. أخيرًا اتشجعت ونزّلت أول رسمة ليها. بعد دقايق، التعليقات بدأت تيجي… ومش كلها لطيفة.', "This is Noor. She's 17 and loves drawing. She finally felt brave enough to post her first drawing. Minutes later, the comments started coming in… and not all of them are kind."),
        say: { who: 'noor', text: A('هو أنا فعلًا وحشة كده؟ كنت مبسوطة أوي بالرسمة دي…', 'Am I really that bad? I was so happy with this drawing…') },
        screen: c => post(c, { toast: A('٣ تعليقات جديدة على البوست', '3 new comments on your post') }) },
      explore: { id: 'explore', type: 'explore', step: 1, next: 'd1',
        title: A('بُصّي على الموقف كويس', 'Take a closer look'),
        text: A('قبل ما تقرري، اكتشفي التفاصيل. كل علامة في الموبايل بتقولك حاجة عن اللي بيحصل.', 'Before you decide, explore the details. Each spot on the phone tells you something about what\'s going on.'),
        hotspots: [
          { id: 'c1', label: A('التعليق ده', 'This comment'), info: A('ده مش رأي في الرسمة، ده هجوم على نور نفسها. النقد بيكون عن الحاجة، والتنمر بيكون عن الشخص وقصده يجرح.', "This isn't feedback on the drawing, it's an attack on Noor herself. Criticism is about the work; bullying targets the person and is meant to hurt.") },
          { id: 'acc', label: A('الحساب ده', 'This account'), info: A('الحساب اتعمل امبارح، ومفيهوش صورة ولا بوستات. حسابات كتير بتتعمل مخصوص عشان تضايق حد وهي مستخبية.', 'The account was created yesterday, with no photo or posts. Many accounts are made just to harass someone while hiding.') },
          { id: 'time', label: A('توقيت التعليقات', 'The timing'), info: A('التعليقات بتيجي ورا بعض كل دقيقتين ومن نفس الحسابات. التكرار ده علامة إنه مقصود، مش رأي عابر.', "The comments keep coming every couple of minutes from the same accounts. That repetition shows it's deliberate, not a passing opinion.") },
          { id: 'friend', label: A('تعليق مريم', "Mariam's comment"), info: A('مش كل الناس ضدك. فيه ناس شايفاكي وبتدعمك زي مريم، وده مهم تفتكريه.', "Not everyone is against you. People like Mariam see you and support you, and that's worth remembering.") }
        ],
        screen: c => post(c, { hot: true }) },
      d1: { id: 'd1', type: 'choice', step: 2, next: 's2', short: A('التعليقات الجارحة', 'The hurtful comments'),
        title: A('القرار الأول', 'First decision'),
        q: A('لو إنتِ مكان نور، هتعملي إيه دلوقتي؟', 'If you were Noor, what would you do now?'),
        screen: c => post(c, {}),
        choices: [
          { id: 'reply', tone: 'risk', set: { replied: true }, label: A('أرد عليهم بنفس أسلوبهم وأهزّقهم', 'Reply in the same way and tell them off'),
            fb: { title: A('الرد ممكن يدّيهم اللي مستنيينه', 'Replying may give them what they want'),
              body: A('الغضب إحساس طبيعي جدًا. بس اللي بيتنمر غالبًا مستني رد فعل. الرد بنفس الأسلوب ممكن يجيب تعليقات أكتر، وممكن ياخدوا سكرين شوت لردك ويستخدموه ضدك.', 'Feeling angry is completely natural. But a bully is often waiting for a reaction. Replying the same way can bring more comments, and they might screenshot your reply and use it against you.'),
              alt: A('خدي سكرين شوت للتعليقات، وبعدين اخفيها أو اقفلي التعليقات. لو محتاجة تطلّعي اللي جواكي، اكتبيه في النوتس وماتبعتيهوش.', "Screenshot the comments, then hide them or turn comments off. If you need to let it out, write it in your notes and don't send it.") },
            screen: c => post(c, { comments: COMMENTS.slice(1).concat([
              { u: 'noor.draws', img: NOOR, mine: true, t: A('إنتوا اللي فاشلين ومحدش طايقكم!', "You're the losers, nobody can stand you!"), when: A('دلوقتي', 'now') },
              { u: 'dhk.zone', tone: 'grey', t: A('اتعصبت 😂😂 سكرين شوت ✅', 'She got mad 😂😂 screenshot ✅'), when: A('دلوقتي', 'now') },
              { u: 'user_8841', tone: 'grey', t: A('كمّلي كمّلي 🍿', 'Go on, go on 🍿'), when: A('دلوقتي', 'now') }]) }) },
          { id: 'delete', tone: 'mid', set: { noEvidence: true }, label: A('أمسح البوست كله بسرعة', 'Delete the whole post right away'),
            fb: { title: A('إنك عايزة تحمي نفسك مفهوم', 'Wanting to protect yourself makes sense'),
              body: A('عايزة الوجع يقف، وده حقك. بس لو مسحتي البوست قبل ما تحفظي حاجة، التعليقات هتروح معاه، ولو الموضوع كبر مش هيبقى معاكِ دليل.', 'You want the hurt to stop, and that\'s your right. But if you delete the post before saving anything, the comments go with it, and if things escalate you won\'t have evidence.'),
              alt: A('الأول سكرين شوت للتعليقات واسم الحسابات والتاريخ. بعدها تقدري تأرشفي البوست أو تخفيه بدل ما تمسحيه.', 'First screenshot the comments, the account names and the dates. Then you can archive or hide the post instead of deleting it.') },
            screen: c => `${bar(c)}${app(c, c.L === 'ar' ? 'بوستات' : 'Posts')}<div class="ph-empty">${sysNote(c.L === 'ar' ? 'البوست اتمسح.' : 'Post deleted.')}${sysNote(c.L === 'ar' ? 'التعليقات اتمسحت معاه، ومفيش نسخة محفوظة عندك.' : 'The comments were deleted with it, and you have no saved copy.', 'is-warn')}</div>` },
          { id: 'evidence', tone: 'safe', best: true, set: { evidence: true }, label: A('آخد سكرين شوت للتعليقات، وبعدين أخفيها وأقفل التعليقات', 'Screenshot the comments, then hide them and turn comments off'),
            fb: { title: A('كده حميتي نفسك واحتفظتي بحقك', 'You protected yourself and kept your options open'),
              body: A('السكرين شوت (فيه الكلام واسم الحساب والوقت) بيحفظ الدليل لو احتجتيه بعدين. وقفل التعليقات أو إخفاؤها بيوقف الأذى من غير ما تدخلي في خناقة.', 'A screenshot (with the words, the account name and the time) keeps the evidence in case you need it later. Hiding or turning off comments stops the harm without getting into a fight.'),
              extra: A('تقدري كمان تبلّغي المنصة عن التعليقات أو الحسابات من زرار الإبلاغ.', 'You can also report the comments or accounts using the platform\'s report button.') },
            screen: c => post(c, { closed: true, after: shot(c) }) },
          { id: 'ignore', tone: 'mid', label: A('أقفل الموبايل وأحاول أنسى', 'Put the phone away and try to forget'),
            fb: { title: A('البريك مفيد، بس لوحده مش كفاية', "A break helps, but it isn't enough on its own"),
              body: A('إنك تبعدي شوية عن الموبايل بيحمي أعصابك. بس التعليقات هتفضل موجودة وممكن تزيد، وممكن تتمسح قبل ما تحفظيها.', 'Stepping away protects your peace. But the comments stay up and may grow, and they could be deleted before you save them.'),
              alt: A('خدي البريك، بس قبلها: سكرين شوت، واقفلي التعليقات. كده ترتاحي وإنتِ مطمنة.', 'Take the break, but first: screenshot and turn comments off. Then you can rest with peace of mind.') },
            screen: c => `${bar(c)}<div class="ph-lock ph-lock--dim"><p class="ph-lock-t">${c.L === 'ar' ? '١٠:٤٠' : '10:40'}</p>
              <div class="ph-note" style="--d:1"><b>${esc(c.L === 'ar' ? 'بوستات' : 'Posts')}</b><p>${esc(c.L === 'ar' ? '+٩ تعليقات جديدة على رسمتك' : '+9 new comments on your drawing')}</p></div>
              <div class="ph-note" style="--d:2"><b>${esc(c.L === 'ar' ? 'بوستات' : 'Posts')}</b><p>${esc(c.L === 'ar' ? 'dhk.zone شارك البوست بتاعك' : 'dhk.zone shared your post')}</p></div></div>` }
        ] },
      s2: { id: 's2', type: 'choice', step: 3, next: 's3', short: A('جروب الفصل', 'The group chat'),
        title: A('تاني يوم، في جروب الفصل', 'The next day, in the class group'),
        text: c => c.flags.replied ? A('حد نزّل صورة من رسمة نور في جروب الفصل، ومعاها سكرين شوت لردها امبارح. الكل بيتريق.', "Someone posted Noor's drawing in the class group, along with a screenshot of her reply yesterday. Everyone is mocking her.")
          : c.flags.noEvidence ? A('نور مسحت البوست، بس حد كان محتفظ بنسخة ونزّلها في جروب الفصل وبيتريقوا عليها.', 'Noor deleted the post, but someone had kept a copy and shared it in the class group to mock her.')
          : A('حد نزّل صورة من رسمة نور في جروب الفصل وبيتريقوا عليها. الجروب فيه ٢٩ واحد.', "Someone shared Noor's drawing in the class group to mock it. There are 29 people in the group."),
        say: { who: 'mariam', text: A('نور، إنتِ كويسة؟ شفت اللي في الجروب 💜', 'Noor, are you okay? I saw the group 💜') },
        q: A('الجروب كله شايف. تعملي إيه؟', 'The whole group can see it. What do you do?'),
        app: 'chat', screen: c => chat(c, groupHead(c), groupMsgs(c), dmBanner(c)),
        choices: [
          { id: 'argue', tone: 'risk', label: A('أكتب في الجروب: «اللي عمل كده جبان»', 'Write in the group: "Whoever did this is a coward"'),
            fb: { title: A('ممكن الجروب يتحوّل لخناقة', 'The group could turn into a fight'),
              body: A('من حقك تزعلي، وكلامك مش غلط. بس الرد قدام الكل بيخلي الموضوع أكبر، وبيدّي فرصة لناس أكتر تدخل وتتريق.', "You have every right to be upset, and you're not wrong. But replying in front of everyone makes it bigger and gives more people the chance to join in."),
              alt: A('احفظي الرسايل، واكتمي الجروب. ولو حابة تتكلمي، كلمي مشرف الجروب أو حد بتثقي فيه على الخاص.', 'Save the messages and mute the group. If you want to speak up, message the group admin or someone you trust privately.') },
            screen: c => chat(c, groupHead(c), groupMsgs(c).concat([{ me: true, t: A('اللي عمل كده جبان', 'Whoever did this is a coward'), when: A('٩:٠٥ م', '9:05 pm') }, { who: 'K', whoN: A('كريم', 'Karim'), tone: 'blue', t: A('أوه 😂 الفنانة زعلت', 'Ooh 😂 the artist is upset'), when: A('٩:٠٥ م', '9:05 pm') }, { who: 'S', whoN: A('سارة', 'Sara'), tone: 'pink', t: A('😂😂', '😂😂'), when: A('٩:٠٦ م', '9:06 pm') }])) },
          { id: 'leave', tone: 'mid', label: A('أخرج من الجروب فورًا', 'Leave the group immediately'),
            fb: { title: A('إنك تبعدي عن الأذى خطوة كويسة', 'Getting away from the harm is a good step'),
              body: A('الخروج بيوقف الرسايل عنك. بس الرسايل هتفضل عندهم، ومش هتقدري ترجعيلها لو احتجتي دليل بعدين.', "Leaving stops the messages reaching you. But the messages stay with them, and you won't be able to go back to them if you need evidence later."),
              alt: A('احفظي الرسايل الأول (سكرين شوت فيه الأسامي والوقت)، وبعدين اكتمي الجروب أو اخرجي منه.', 'Save the messages first (screenshots with names and times), then mute or leave the group.') },
            screen: c => chat(c, groupHead(c), groupMsgs(c), sysNote(c.L === 'ar' ? 'خرجتي من الجروب. الرسايل اختفت من عندك.' : 'You left the group. The messages are gone from your phone.', 'is-warn')) },
          { id: 'report', tone: 'safe', best: true, set: { evidence: true }, label: A('أحفظ الرسايل، أكتم الجروب، وأبلّغ مشرف الجروب أو المنصة', 'Save the messages, mute the group, and report to the admin or the platform'),
            fb: { title: A('حميتي نفسك من غير ما تدخلي في خناقة', 'You protected yourself without a fight'),
              body: A('الرسايل المحفوظة دليل. الكتم بيوقف الإشعارات اللي بتوجعك. والإبلاغ بيحط المسؤولية على اللي غلط، مش عليكِ.', 'Saved messages are evidence. Muting stops the notifications that hurt. Reporting puts the responsibility on the people who did wrong, not on you.'),
              extra: A('ردّي على مريم كمان. وجود حد جنبك بيفرق.', 'Reply to Mariam too. Having someone by your side makes a difference.') },
            screen: c => chat(c, groupHead(c), groupMsgs(c), shot(c) + sysNote(c.L === 'ar' ? '🔕 الجروب مكتوم · اتبعت بلاغ للمشرف' : '🔕 Group muted · report sent to the admin')) },
          { id: 'mariam', tone: 'safe', label: A('أرد على مريم وأحكيلها اللي حاصل', 'Reply to Mariam and tell her what\'s happening'),
            fb: { title: A('إنك تحكي لحد بتثقي فيه بيخفف الحمل', 'Telling someone you trust lightens the load'),
              body: A('مش لازم تشيلي ده لوحدك. مريم ممكن تساعدك تحفظي الرسايل، وتقف جنبك قدام الجروب، أو تروحوا سوا لحد كبير.', "You don't have to carry this alone. Mariam can help you save the messages, stand by you, or go with you to an adult."),
              extra: A('مع مريم: احفظوا الرسايل سوا، واكتمي الجروب، وبلّغوا مشرف الجروب.', 'With Mariam: save the messages together, mute the group and report to the admin.') },
            screen: c => chat(c, `${av('m', MARIAM)}<div><b>${esc(c.L === 'ar' ? 'مريم' : 'Mariam')}</b><small>${esc(c.L === 'ar' ? 'أونلاين' : 'online')}</small></div>`, [
              { who: 'm', img: MARIAM, whoN: A('مريم', 'Mariam'), t: A('نور، إنتِ كويسة؟ شفت اللي في الجروب 💜', 'Noor, are you okay? I saw the group 💜'), when: A('٩:٠٤ م', '9:04 pm') },
              { me: true, t: A('مش كويسة خالص… مكسوفة أروح المدرسة بكرة', "Not okay at all… I'm embarrassed to go to school tomorrow"), when: A('٩:٠٦ م', '9:06 pm') },
              { who: 'm', img: MARIAM, whoN: A('مريم', 'Mariam'), t: A('إنتِ مش غلطانة في حاجة. يلا نحفظ الرسايل ونكلّم مس هالة سوا؟', "You did nothing wrong. Shall we save the messages and talk to Ms Hala together?"), when: A('٩:٠٧ م', '9:07 pm') }]) }
        ] },
      s3: { id: 's3', type: 'choice', step: 4, next: 'end', short: A('الرسايل المتكررة', 'The repeated messages'),
        title: A('رسايل كل يوم', 'Messages every day'),
        text: A('بعد كام يوم، حساب مجهول بقى يبعت لنور رسايل كل يوم. آخر رسالة فيها تهديد.', 'A few days later, an unknown account starts messaging Noor every day. The latest message contains a threat.'),
        say: { who: 'noor', text: A('أنا خايفة… ومش عارفة مين ده.', "I'm scared… and I don't know who this is.") },
        q: A('الرسايل بقت كل يوم وفيها تهديد. تعملي إيه؟', 'The messages come daily and include a threat. What do you do?'),
        app: 'chat', screen: c => chat(c, threatHead(c), THREATS),
        choices: [
          { id: 'ask', tone: 'risk', label: A('أرد وأسأله: إنت مين وعايز إيه؟', 'Reply and ask: who are you and what do you want?'),
            fb: { title: A('الرد بيأكدله إن رسايله بتوصل', 'Replying confirms his messages reach you'),
              body: A('طبيعي تبقي عايزة تعرفي مين. بس الرد بيقوله إن رسايله بتأثر فيكِ، وده غالبًا بيخليه يكمّل أو يزوّد.', "It's natural to want to know who it is. But replying tells him his messages affect you, which often makes him continue or escalate."),
              alt: A('ماترديش. احفظي الرسايل واسم الحساب والتاريخ، وبعدين إبلاغ وبلوك، واحكي لحد بتثقي فيه.', "Don't reply. Save the messages, the account name and the dates, then report and block, and tell someone you trust.") },
            screen: c => chat(c, threatHead(c), THREATS.concat([{ me: true, t: A('إنت مين وعايز إيه مني؟', 'Who are you and what do you want from me?'), when: A('دلوقتي', 'now') }, { who: 'x', tone: 'dark', whoN: 'x_watcher_0', t: A('هتعرفي قريب 😈', "You'll find out soon 😈"), when: A('دلوقتي', 'now') }])) },
          { id: 'block', tone: 'mid', label: A('أعمل بلوك على طول', 'Block right away'),
            fb: { title: A('البلوك بيوقف الرسايل، وده كويس', "Blocking stops the messages, and that's good"),
              body: A('بس لو عملتيه قبل ما تحفظي الرسايل، ممكن تختفي من عندك. وصاحب الحساب ممكن يعمل حساب تاني، ووقتها هتحتاجي الدليل.', 'But if you block before saving the messages, they may disappear from your phone. The person could also open another account, and then you\'ll need the evidence.'),
              alt: A('سكرين شوت الأول (الرسايل واسم الحساب والتاريخ)، وبعدين إبلاغ وبلوك.', 'Screenshot first (the messages, account name and dates), then report and block.') },
            screen: c => `${bar(c)}<div class="ph-chat-h">${threatHead(c)}</div><div class="ph-empty">${sysNote(c.L === 'ar' ? '⛔ عملتي بلوك لـ x_watcher_0' : '⛔ You blocked x_watcher_0')}${sysNote(c.L === 'ar' ? 'المحادثة مش ظاهرة دلوقتي، ومفيش سكرين شوت محفوظ.' : 'The conversation is no longer visible, and no screenshot was saved.', 'is-warn')}</div>` },
          { id: 'safe', tone: 'safe', best: true, label: A('أحفظ الرسايل، أبلّغ عن الحساب وأعمل بلوك، وأحكي لحد كبير بثق فيه', 'Save the messages, report and block the account, and tell an adult I trust'),
            fb: { title: A('دي أأمن خطوات قدام التهديد', 'These are the safest steps against a threat'),
              body: A('الدليل محفوظ، والحساب مبلَّغ عنه ومش هيوصلك، وفيه حد كبير جنبك يساعدك تقرري الخطوة الجاية.', "The evidence is saved, the account is reported and can't reach you, and an adult is by your side to help decide the next step."),
              extra: A('لأن فيه تهديد، ده مش تنمر عادي. ممكن تبلّغي جهة رسمية، وهتلاقي الأرقام في آخر المحاكاة مع حالة التحقق بتاعتها.', "Because there's a threat, this goes beyond bullying. You can report it officially; you'll find the numbers at the end, with their verification status.") },
            screen: c => chat(c, threatHead(c), THREATS, shot(c) + sysNote(c.L === 'ar' ? '🚩 اتبعت بلاغ · ⛔ الحساب متعمله بلوك' : '🚩 Report sent · ⛔ Account blocked')) },
          { id: 'keep', tone: 'mid', label: A('أسكت ومقولش لحد عشان محدش يعرف', "Stay quiet and tell no one, so nobody finds out"),
            fb: { title: A('الإحساس ده مفهوم، وإنتِ مش غلطانة', "That feeling makes sense, and you're not to blame"),
              body: A('الكسوف أو الخوف طبيعي جدًا. بس إنك تشيلي التهديد لوحدك تقيل، والسكوت مش بيوقفه.', "Embarrassment or fear is completely natural. But carrying a threat alone is heavy, and silence doesn't stop it."),
              alt: A('اختاري حد واحد بتثقي فيه: حد من أهلك، مدرّسة، أو صاحبة. ومعاهم احفظي الرسايل وبلّغي.', 'Choose one person you trust: family, a teacher or a friend. With them, save the messages and report.') },
            screen: c => chat(c, threatHead(c), THREATS.concat([{ who: 'x', tone: 'dark', whoN: 'x_watcher_0', t: A('ليه مش بتردي؟ 👀', "Why aren't you answering? 👀"), when: A('بعد ساعة', 'an hour later') }])) }
        ] },
      end: { id: 'end', type: 'outcome', step: 5 }
    },
    outcome: {
      img: NOOR,
      title: A('نور مش لوحدها، وإنتِ كمان مش لوحدك', "Noor isn't alone, and neither are you"),
      text: A('القصة دي خيالية، بس المواقف دي بتحصل. ده ملخص اللي جربتيه، وأأمن طريقة تتعاملي بيها.', "This story is fictional, but these situations happen. Here's a summary of what you tried and the safest way to respond."),
      learned: [
        A('التنمر بيستهدف الشخص وبيتكرر، وعمره ما بيكون ذنبك.', "Bullying targets the person and repeats, and it's never your fault."),
        A('الرد بنفس الأسلوب غالبًا بيزوّد الهجوم.', 'Replying in the same way usually makes it worse.'),
        A('الدليل بيتحفظ قبل أي مسح أو خروج أو بلوك.', 'Save the evidence before deleting, leaving or blocking.'),
        A('التهديد مش تنمر عادي، وليه طرق إبلاغ رسمية.', 'A threat goes beyond bullying and can be reported officially.')
      ],
      steps: [
        { t: A('احفظي الأدلة', 'Save the evidence'), d: A('سكرين شوت للكلام واسم الحساب والتاريخ.', 'Screenshot the words, account name and date.') },
        { t: A('ماترديش على التنمر', "Don't reply to the bullying"), d: A('خدي نفس وابعدي شوية.', 'Breathe and step away.') },
        { t: A('اتحكمي مين يوصلك', 'Control who can reach you'), d: A('اقفلي أو اخفي التعليقات، Restrict، Mute، بلوك.', 'Turn off or hide comments, Restrict, Mute, Block.') },
        { t: A('بلّغي المنصة', 'Report to the platform'), d: A('من زرار الإبلاغ بعد ما تحفظي الأدلة.', 'Use the report button after saving evidence.') },
        { t: A('احكي لحد بتثقي فيه', 'Tell someone you trust'), d: A('صاحبة، حد من أهلك، أو مدرّسة.', 'A friend, family member or teacher.') },
        { t: A('اهتمي بنفسك', 'Look after yourself'), d: A('بريك من الموبايل، ودعم نفسي لو الضغط كبير.', 'A break from your phone, and emotional support if it feels heavy.') },
        { t: A('لو فيه تهديد، بلّغي رسمي', 'If there are threats, report officially'), d: A('شوفي الجهات اللي تحت.', 'See the channels below.') }
      ],
      next: [
        { t: A('راجعي أدوات التعليقات والبلوك في مراكز مساعدة المنصات', 'Review comment and blocking tools in platform help centres'), href: '#help' },
        { t: A('اطلبي دعم من فريق هي', 'Request support from the هي team'), href: '#support' },
        { t: A('احكي بأمان في المساحة الآمنة (ممكن من غير اسم)', 'Talk safely in the safe space (anonymously if you like)'), href: 'safe-space.html' }
      ],
      support: c => {
        const tbv = c.L === 'ar' ? 'بانتظار التحقق' : 'To be verified', team = c.L === 'ar' ? 'الفريق يأكده' : 'Team to confirm';
        const row = (n, ar, en, ok) => `<li><span>${esc(c.L === 'ar' ? ar : en)}</span><a class="sim-call" href="tel:${n}" dir="ltr">${n}</a><span class="vs ${ok ? 'vs--ok' : 'vs--tbv'}">${ok ? team : tbv}</span></li>`;
        return `<ul class="sim-sup">${row('122', 'لو في خطر فوري · النجدة', 'Immediate danger · Police', false)}${row('15115', 'المجلس القومي للمرأة · الشكاوى', 'National Council for Women · Complaints', true)}${row('108', 'وزارة الداخلية · مباحث الإنترنت', 'Ministry of Interior · Cybercrime', false)}${row('16000', 'خط نجدة الطفل · أقل من ١٨', 'Child Helpline · under 18', false)}</ul>
          <p class="sim-sup-n">${esc(c.L === 'ar' ? 'هي مش خدمة طوارئ. الأرقام اللي عليها «بانتظار التحقق» الفريق هيأكدها قبل الإطلاق.' : 'هي is not an emergency service. Numbers marked «To be verified» will be confirmed by the team before launch.')}</p>`;
      }
    }
  };
  window.HESim.mount('#sim', S);
})();
