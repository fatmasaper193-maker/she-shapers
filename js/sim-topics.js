/* هي Shapes · The four Digital Safety Lab simulations (fictional situations).
   Advice follows each lab's approved steps. Support numbers keep their verification
   status from the lab pages; no new contacts or procedures are added here. */
(() => {
  const { A, esc, tx } = window.HESim;
  const NOOR = 'assets/chars/c01.webp', MARIAM = 'assets/chars/c06.webp';
  const R = {
    p122: { n: '122', name: A('خطر فوري · النجدة', 'Immediate danger · Police'), ok: false },
    ncw: { n: '15115', name: A('المجلس القومي للمرأة · الشكاوى', 'National Council for Women · Complaints'), ok: true },
    moi: { n: '108', name: A('وزارة الداخلية · مباحث الإنترنت', 'Ministry of Interior · Cybercrime'), ok: false },
    child: { n: '16000', name: A('خط نجدة الطفل · أقل من ١٨', 'Child Helpline · under 18'), ok: false }
  };
  const Q = A('تعملي إيه؟', 'What would you do?');

  const TOPICS = {
    /* ---------------- Cyberbullying ---------------- */
    cyberbullying: {
      accent: 'coral',
      decisions: [
        { sit: A('نزّلتي رسمة، وبقت تيجيلك تعليقات جارحة من نفس الحسابات كل شوية.', 'You posted a drawing, and the same accounts keep leaving hurtful comments.'), q: Q,
          screen: (u, l) => u.head(A('noor.draws · بوست', 'noor.draws · post'), A('من ٥ دقايق', '5 min ago'), u.av('', NOOR)) + u.msgs([
            { name: 'user_8841', t: A('إيه ده؟ عيّل في ابتدائي يرسم أحسن 😂', 'What is this? A kid draws better 😂') },
            { name: 'dhk.zone', t: A('بطّلي تنزّلي حاجات محدش عايزها', 'Stop posting things nobody wants') },
            { name: 'user_8841', t: A('😂😂😂', '😂😂😂') }]),
          choices: [
            { id: 'reply', tone: 'risk', label: A('أرد عليهم بنفس أسلوبهم', 'Reply the same way'),
              res: A('الرد غالبًا بيزوّد الهجوم، وممكن ياخدوا ردك سكرين شوت ويستخدموه ضدك.', 'Replying usually makes it worse, and they may screenshot your reply to use against you.'),
              tip: A('ماترديش. خدي نفس وابعدي شوية.', "Don't reply. Breathe and step away.") },
            { id: 'delete', tone: 'mid', label: A('أمسح البوست فورًا', 'Delete the post right away'),
              res: A('بيوقف الوجع، بس التعليقات بتروح معاه ومش هيبقى معاكِ دليل.', "It stops the hurt, but the comments disappear with it and you'll have no evidence."),
              tip: A('خدي سكرين شوت الأول، وبعدين اخفي البوست.', 'Take a screenshot first, then hide the post.') },
            { id: 'shot', tone: 'safe', label: A('آخد سكرين شوت للتعليقات والحسابات والتاريخ', 'Screenshot the comments, accounts and dates'),
              res: A('كده الدليل محفوظ لو احتجتيه في بلاغ.', 'Now the evidence is saved in case you need to report.'),
              tip: A('بعدها اقفلي التعليقات أو اخفيها.', 'Then turn off or hide the comments.'),
              screen: u => u.sys(A('📸 اتحفظت ٣ سكرين شوت', '📸 3 screenshots saved'), 'is-ok') + u.sys(A('🔒 التعليقات مقفولة', '🔒 Comments turned off')) }
          ] },
        { sit: A('نفس الحسابات بقت تبعتلك رسايل على الخاص كمان.', 'The same accounts are now messaging you privately too.'), q: Q,
          screen: u => u.head('user_8841', A('طلب رسالة', 'Message request'), u.av('U', null, 'grey')) + u.msgs([
            { t: A('فاكرة نفسك فنانة؟', 'You think you\'re an artist?'), when: A('امبارح', 'Yesterday') },
            { t: A('محدش طايقك', 'Nobody can stand you'), when: A('النهارده', 'Today') }]),
          choices: [
            { id: 'block', tone: 'safe', label: A('أبلّغ عن الحسابات وأعمل بلوك', 'Report the accounts and block them'),
              res: A('كده مش هيقدروا يوصلولك، والمنصة تقدر تتصرف معاهم.', "They can't reach you anymore, and the platform can act on them."),
              tip: A('لو مش عايزة بلوك، اعملي Restrict أو Mute.', "If you don't want to block, use Restrict or Mute.") },
            { id: 'wait', tone: 'mid', label: A('أسيبهم يمكن يزهقوا', 'Leave it, maybe they\'ll get bored'),
              res: A('التجاهل بيريحك شوية، بس التكرار غالبًا بيستمر.', 'Ignoring gives you some peace, but it usually keeps happening.'),
              tip: A('اتحكمي مين يوصلك: بلوك أو Restrict، وبلّغي.', 'Control who reaches you: block or restrict, and report.') },
            { id: 'threat', tone: 'risk', label: A('أبعتلهم وأهددهم', 'Message them back with a threat'),
              res: A('التهديد بيصعّب الموقف، وممكن يتحسب عليكِ.', 'Threatening makes things harder and could count against you.'),
              tip: A('ماترديش، واستخدمي زرار الإبلاغ.', "Don't reply; use the report button.") }
          ] },
        { sit: A('إنتِ مضايقة، وصاحبتك مريم سألتك لو إنتِ كويسة.', "You feel down, and your friend Mariam asks if you're okay."), q: Q,
          screen: u => u.head(A('مريم', 'Mariam'), A('أونلاين', 'online'), u.av('', MARIAM)) + u.msgs([{ t: A('إنتِ كويسة؟ شفت التعليقات 💜', 'Are you okay? I saw the comments 💜'), when: A('دلوقتي', 'now') }]),
          choices: [
            { id: 'tell', tone: 'safe', label: A('أحكيلها، أو أحكي لحد كبير بثق فيه', 'Tell her, or an adult I trust'),
              res: A('مش لازم تشيلي ده لوحدك. حد جنبك يقدر يساعدك في البلاغ.', "You don't have to carry this alone. Someone by your side can help you report."),
              tip: A('ولو الضغط كبير، اطلبي دعم نفسي.', 'If it feels heavy, ask for emotional support.') },
            { id: 'quiet', tone: 'mid', label: A('أقولها «أنا تمام» وأسكت', 'Say "I\'m fine" and keep quiet'),
              res: A('الإحساس ده مفهوم، بس إنك تشيليها لوحدك تقيل.', 'That feeling makes sense, but carrying it alone is heavy.'),
              tip: A('اختاري حد واحد بتثقي فيه تحكيله.', 'Choose one person you trust to talk to.') }
          ] }
      ],
      end: { title: A('اللي يفرق في التنمر الإلكتروني', 'What makes the difference with cyberbullying'),
        safest: [A('احفظي الأدلة: سكرين شوت للكلام والحساب والتاريخ.', 'Save evidence: screenshot the words, account and date.'), A('ماترديش على التنمر.', "Don't reply to the bullying."), A('بلوك أو Restrict، وبلّغي المنصة.', 'Block or restrict, and report to the platform.'), A('احكي لحد بتثقي فيه.', 'Tell someone you trust.')],
        takeaways: [A('التنمر عمره ما بيكون ذنبك.', 'Bullying is never your fault.'), A('الدليل قبل المسح أو البلوك.', 'Evidence before deleting or blocking.'), A('لو فيه تهديد أو نشر لصورك، بلّغي رسمي.', 'If there are threats or your photos are shared, report officially.')],
        rows: [R.ncw, R.moi, R.child] }
    },

    /* ---------------- Blackmail ---------------- */
    blackmail: {
      accent: 'teal',
      decisions: [
        { sit: A('جالك رسالة من حساب غريب: معاه صور ليكِ، وهينشرها لو مادفعتيش النهارده.', "A stranger messages you: they have photos of you and will post them unless you pay today."), q: Q,
          screen: u => u.head('anon.4471', A('حساب جديد · طلب رسالة', 'New account · message request'), u.av('A', null, 'dark')) + u.msgs([
            { t: A('معايا صور ليكِ.', 'I have photos of you.'), warn: true },
            { t: A('ابعتي ٢٠٠٠ جنيه النهارده، وإلا هنشرها لكل صحابك.', 'Send 2,000 EGP today, or I\'ll post them to all your friends.'), warn: true, when: A('٩:٣٨ م', '9:38 pm') }]),
          choices: [
            { id: 'pay', tone: 'risk', label: A('أدفع عشان يسكت', 'Pay so they stop'),
              res: A('الدفع غالبًا بيخليه يطلب أكتر، ومفيش أي ضمان إنه يمسح حاجة.', "Paying usually leads to more demands, and there's no guarantee anything gets deleted."),
              tip: A('ماتدفعيش وماتبعتيش أي حاجة.', "Don't pay and don't send anything.") },
            { id: 'talk', tone: 'risk', label: A('أرد وأحاول أتفاهم معاه', 'Reply and try to negotiate'),
              res: A('الكلام معاه بيدّيله فرصة يضغط عليكِ أكتر.', 'Talking gives them more chances to pressure you.'),
              tip: A('وقفي الرد خالص.', 'Stop replying completely.') },
            { id: 'save', tone: 'safe', label: A('ماردش، وآخد سكرين شوت للرسايل والحساب', "Don't reply; screenshot the messages and the account"),
              res: A('كده مدّيتيهوش اللي عايزه، والدليل بقى معاكِ.', "You didn't give them what they want, and you have the evidence."),
              tip: A('ماتمسحيش المحادثة، واحفظي رابط الحساب والتاريخ.', "Don't delete the chat; save the account link and dates.") }
          ] },
        { sit: A('بعت تاني: «معاكِ ساعة». إنتِ خايفة.', 'They write again: "You have one hour." You feel scared.'), q: Q,
          screen: u => u.head('anon.4471', '', u.av('A', null, 'dark')) + u.msgs([{ t: A('معاكِ ساعة ⏳', 'You have one hour ⏳'), warn: true, when: A('٩:٥٢ م', '9:52 pm') }]),
          choices: [
            { id: 'delete', tone: 'mid', label: A('أعمل بلوك وأمسح المحادثة', 'Block and delete the chat'),
              res: A('البلوك مفيد، بس مسح المحادثة بيضيّع الدليل.', 'Blocking helps, but deleting the chat loses the evidence.'),
              tip: A('بلّغي عن الحساب الأول، وبعدين بلوك، وسيبي المحادثة.', 'Report the account first, then block, and keep the chat.') },
            { id: 'report', tone: 'safe', label: A('أبلّغ المنصة عن الحساب، وبعدين بلوك', 'Report the account, then block'),
              res: A('المنصة تقدر توقف الحساب، والدليل لسه محفوظ عندك.', 'The platform can stop the account, and your evidence is still saved.'),
              tip: A('وأمّني حساباتك: كلمة سر جديدة وتحقق بخطوتين.', 'Secure your accounts: a new password and two-step verification.'),
              screen: u => u.sys(A('🚩 اتبعت البلاغ', '🚩 Report sent'), 'is-ok') + u.sys(A('⛔ الحساب متعمله بلوك', '⛔ Account blocked')) }
          ] },
        { sit: A('لسه قلقانة، ومش عارفة تعملي إيه بعد كده.', "You're still worried and unsure what to do next."), q: Q,
          screen: u => u.notif(A('رسالة', 'Message'), A('مريم: لو محتاجة أي حاجة أنا هنا 💜', "Mariam: I'm here if you need anything 💜")),
          choices: [
            { id: 'tell', tone: 'safe', label: A('أحكي لحد بثق فيه، ونبلّغ جهة رسمية', 'Tell someone I trust, and report officially'),
              res: A('إنتِ مش لوحدك، والبلاغ الرسمي بيحميكِ.', "You're not alone, and an official report protects you."),
              tip: A('الأرقام في الخلاصة، ومعاها حالة التحقق.', 'The numbers are in the summary, with their verification status.') },
            { id: 'wait', tone: 'risk', label: A('أستنى وأشوف هيعمل إيه', 'Wait and see what they do'),
              res: A('الاستنا بيسيبك لوحدك تحت الضغط.', 'Waiting leaves you alone under pressure.'),
              tip: A('احكي لحد بتثقي فيه النهارده.', 'Tell someone you trust today.') }
          ] }
      ],
      end: { title: A('اللي يفرق في الابتزاز', 'What makes the difference with blackmail'),
        safest: [A('ماتدفعيش وماتبعتيش أي حاجة.', "Don't pay and don't send anything."), A('وقفي الرد.', 'Stop replying.'), A('احفظي الأدلة، وماتمسحيش حاجة.', 'Save evidence and delete nothing.'), A('بلّغي عن الحساب، وبعدين بلوك.', 'Report the account, then block.'), A('احكي لحد بتثقي فيه، وبلّغي رسمي.', 'Tell someone you trust, and report officially.')],
        takeaways: [A('الابتزاز مش ذنبك، اللي بيبتزك هو الغلطان.', "Blackmail is not your fault; the blackmailer is in the wrong."), A('الاستجابة غالبًا بتزوّد الطلبات.', 'Giving in usually leads to more demands.'), A('الدليل المحفوظ بيساعدك في البلاغ.', 'Saved evidence helps your report.')],
        rows: [R.p122, R.ncw, R.moi, R.child] }
    },

    /* ---------------- AI fake photos ---------------- */
    'ai-fake-photos': {
      accent: 'violet',
      decisions: [
        { sit: A('صاحبتك بعتتلك: فيه صورة ليكِ بتلف في جروب، وباين إنها متعدلة بالذكاء الاصطناعي.', 'A friend tells you a photo of you is going around a group chat, and it looks AI-edited.'), q: Q,
          screen: u => u.head(A('سلمى', 'Salma'), A('أونلاين', 'online'), u.av('S', null, 'pink')) + u.msgs([
            { t: A('في صورة ليكِ بتلف في جروب الدفعة 😟', "There's a photo of you going around the class group 😟") },
            { html: u.hidden(A('صورة متفبركة · مخفية', 'Fabricated photo · hidden')) },
            { t: A('باين إنها معمولة بالذكاء الاصطناعي', 'It looks AI-made'), when: A('دلوقتي', 'now') }]),
          choices: [
            { id: 'share', tone: 'risk', label: A('أشيرها وأقول إنها مزيفة', 'Share it and say it\'s fake'),
              res: A('المشاركة، حتى عشان تنفي، بتزوّد انتشار الصورة.', 'Sharing it, even to deny it, spreads the photo further.'),
              tip: A('ماتشيريش الصورة خالص.', "Don't share the photo at all.") },
            { id: 'save', tone: 'safe', label: A('أحفظ الرابط واسم الحساب والتاريخ', 'Save the link, account name and date'),
              res: A('كده معاكِ دليل تقدري تبلّغي بيه.', 'Now you have evidence to report with.'),
              tip: A('اطلبي من صاحبتك الرابط بدل ما تبعت الصورة نفسها.', 'Ask your friend for the link instead of the photo itself.') },
            { id: 'fight', tone: 'risk', label: A('أتخانق مع اللي نشرها في الجروب', 'Argue with whoever posted it in the group'),
              res: A('الخناقة في الجروب بتلفت النظر للصورة أكتر.', 'A fight in the group draws more attention to the photo.'),
              tip: A('احفظي الدليل، وسيبي الرد للبلاغ.', 'Save the evidence and let reporting do the work.') }
          ] },
        { sit: A('الصورة نزلت كمان على صفحة عامة.', 'The photo has also appeared on a public page.'), q: Q,
          screen: u => u.head('tanta.gossip', A('صفحة عامة', 'Public page'), u.av('T', null, 'grey')) + u.msgs([{ html: u.hidden(A('صورة متفبركة · مخفية', 'Fabricated photo · hidden')) }]) + u.sys(A('⋯  إبلاغ · انتحال شخصية · محتوى مزيف', '⋯  Report · Impersonation · Fake content')),
          choices: [
            { id: 'report', tone: 'safe', label: A('أبلّغ المنصة: انتحال شخصية أو محتوى مزيف', 'Report it: impersonation or fake content'),
              res: A('المنصة تقدر تشيل الصورة وتوقف الحساب.', 'The platform can remove the photo and stop the account.'),
              tip: A('واطلبي إزالتها من نتايج البحث (الرابط في جهات المساعدة).', 'Also request removal from search results (link in help options).'),
              screen: u => u.sys(A('🚩 اتبعت البلاغ للمراجعة', '🚩 Report sent for review'), 'is-ok') },
            { id: 'wait', tone: 'mid', label: A('أستنى يمكن تتمسح لوحدها', 'Wait, maybe it gets removed'),
              res: A('كل ما الوقت يعدي، الصورة بتنتشر أكتر.', 'The longer you wait, the further it spreads.'),
              tip: A('بلّغي دلوقتي من زرار الإبلاغ.', 'Report now with the report button.') }
          ] },
        { sit: A('عايزة تحمي صورك من غير ما تختفي من السوشيال.', 'You want to protect your photos without leaving social media.'), q: Q,
          screen: u => u.head(A('الخصوصية', 'Privacy'), '', '') + u.sys(A('حساب خاص: مقفول', 'Private account: off')) + u.sys(A('مين يقدر يشوف صورك: الكل', 'Who can see your photos: everyone')),
          choices: [
            { id: 'private', tone: 'safe', label: A('أخلي حسابي خاص وأراجع مين يشوف صوري', 'Make my account private and review who sees my photos'),
              res: A('كده صورك متاحة لناس أقل.', 'Fewer people can see your photos now.'),
              tip: A('واحكي لحد بتثقي فيه يساعدك في البلاغ.', 'Tell someone you trust who can help you report.'),
              screen: u => u.head(A('الخصوصية', 'Privacy'), '', '') + u.sys(A('حساب خاص: شغال ✓', 'Private account: on ✓'), 'is-ok') + u.sys(A('مين يقدر يشوف صورك: المتابعين بس', 'Who can see your photos: followers only'), 'is-ok') },
            { id: 'quit', tone: 'mid', label: A('أمسح كل حساباتي', 'Delete all my accounts'),
              res: A('مفهوم، بس مش لازم تختفي. الغلط مش عليكِ.', "Understandable, but you don't have to disappear. It's not your fault."),
              tip: A('قللي مين يشوف صورك بدل ما تمسحي كل حاجة.', 'Limit who sees your photos instead of deleting everything.') }
          ] }
      ],
      end: { title: A('اللي يفرق مع الصور المفبركة', 'What makes the difference with fake photos'),
        safest: [A('ماتشيريش الصورة.', "Don't share the photo."), A('احفظي الرابط واسم الحساب والتاريخ.', 'Save the link, account name and date.'), A('بلّغي المنصة، واطلبي إزالتها من البحث.', 'Report to the platform and request removal from search.'), A('لو فيه تهديد أو طلب فلوس: ماتدفعيش وبلّغي رسمي.', "If there's a threat or a demand for money: don't pay, report officially."), A('احكي لحد بتثقي فيه.', 'Tell someone you trust.')],
        takeaways: [A('الصورة المفبركة مش ذنبك.', 'A fabricated photo is not your fault.'), A('المشاركة بتزوّد الانتشار، حتى لو بنية كويسة.', 'Sharing spreads it, even with good intentions.'), A('الإبلاغ هو أسرع طريق للإزالة.', 'Reporting is the fastest route to removal.')],
        rows: [R.ncw, R.moi, R.child] }
    },

    /* ---------------- Account hacking ---------------- */
    'account-hacking': {
      accent: 'saffron',
      decisions: [
        { sit: A('جالك إشعار إن حد دخل حسابك من جهاز جديد، وإنتِ مش اللي دخلتي.', "You get an alert that someone logged into your account from a new device. It wasn't you."), q: Q,
          screen: u => u.notif(A('تنبيه أمان', 'Security alert'), A('دخول جديد لحسابك', 'New login to your account')) + `<div class="ph-card"><b>${esc(tx(A('جهاز جديد', 'New device')))}</b><p>Windows · Chrome</p><p>${esc(tx(A('مدينة غير معروفة · ٢:١٤ ص', 'Unknown city · 2:14 am')))}</p><div class="ph-card-btns"><span>${esc(tx(A('ده أنا', 'This was me')))}</span><span class="is-alert">${esc(tx(A('ده مش أنا', "This wasn't me")))}</span></div></div>`,
          choices: [
            { id: 'ignore', tone: 'risk', label: A('أتجاهل الإشعار', 'Ignore the alert'),
              res: A('اللي دخل ممكن يغيّر كلمة السر ويقفلك برا.', 'Whoever logged in could change the password and lock you out.'),
              tip: A('اتحركي بسرعة، كل دقيقة بتفرق.', 'Act fast; every minute counts.') },
            { id: 'secure', tone: 'safe', label: A('أدوس «ده مش أنا» من التطبيق وأغيّر كلمة السر', 'Tap "This wasn\'t me" in the app and change the password'),
              res: A('كده بتقفلي الباب قبل ما يغيّر أي حاجة.', "You close the door before they can change anything."),
              tip: A('كلمة سر جديدة وقوية ومختلفة عن أي حساب تاني.', 'A new, strong password, different from any other account.'),
              screen: u => u.sys(A('✓ اتعمل خروج من الجهاز الجديد', '✓ Signed out of the new device'), 'is-ok') + u.sys(A('✓ كلمة السر اتغيرت', '✓ Password changed'), 'is-ok') },
            { id: 'link', tone: 'risk', label: A('أدوس على لينك في رسالة بيقول إنه للتأمين', 'Tap a link in a message that says it\'s for security'),
              res: A('اللينكات دي ممكن تكون نصب عشان تسرق بياناتك.', 'Links like this can be scams to steal your details.'),
              tip: A('ادخلي من التطبيق نفسه أو صفحة المساعدة الرسمية بس.', 'Only use the app itself or the official help page.') }
          ] },
        { sit: A('وصلتك رسالة: «أنا من الدعم الفني، ابعتيلي الكود اللي جالك».', 'A message says: "I\'m from support, send me the code you received."'), q: Q,
          screen: u => u.notif('SMS', A('كود التحقق بتاعك: ٤٨٢٩١٧. ماتشاركيهوش مع حد.', 'Your verification code: 482917. Don\'t share it.')) + u.msgs([{ name: A('الدعم الفني', 'Support team'), t: A('أهلًا، ابعتيلنا الكود عشان نأمّن حسابك.', 'Hi, send us the code so we can secure your account.'), warn: true }]),
          choices: [
            { id: 'send', tone: 'risk', label: A('أبعت الكود', 'Send the code'),
              res: A('الكود ده مفتاح حسابك. اللي ياخده يقدر يدخل.', 'That code is the key to your account. Whoever has it can get in.'),
              tip: A('الكود ليكِ إنتِ بس، حتى لو حد قال إنه من الدعم.', "The code is for you only, even if someone says they're support.") },
            { id: 'keep', tone: 'safe', label: A('ماأبعتش الكود، وأبلّغ عن الرسالة', "Don't send it, and report the message"),
              res: A('كده حميتي حسابك من محاولة نصب.', 'You protected your account from a scam attempt.'),
              tip: A('ماتديش الكود لأي حد.', 'Never give the code to anyone.') }
          ] },
        { sit: A('رجعتي حسابك. عايزة تتأكدي إن محدش لسه جوه.', 'You got your account back. You want to make sure nobody is still in.'), q: Q,
          screen: u => u.head(A('الأمان', 'Security'), '', '') + u.sys(A('الأجهزة المتصلة: موبايلك · Windows (غير معروف)', 'Logged-in devices: your phone · Windows (unknown)'), 'is-warn') + u.sys(A('التحقق بخطوتين: مقفول', 'Two-step verification: off')),
          choices: [
            { id: 'full', tone: 'safe', label: A('أخرج من الأجهزة الغريبة وأفعّل التحقق بخطوتين', 'Sign out unknown devices and turn on two-step verification'),
              res: A('كده محدش هيدخل حتى لو عرف كلمة السر.', "Now nobody can get in, even with the password."),
              tip: A('واتأكدي إن الإيميل ورقم الموبايل بتوعك، ونبّهي صحابك.', 'Check your email and phone number are yours, and warn your friends.'),
              screen: u => u.head(A('الأمان', 'Security'), '', '') + u.sys(A('الأجهزة المتصلة: موبايلك بس ✓', 'Logged-in devices: your phone only ✓'), 'is-ok') + u.sys(A('التحقق بخطوتين: شغال ✓', 'Two-step verification: on ✓'), 'is-ok') },
            { id: 'pw', tone: 'mid', label: A('كفاية إني غيّرت كلمة السر', 'Changing the password is enough'),
              res: A('خطوة مهمة، بس الجهاز الغريب ممكن يفضل داخل.', 'Important step, but the unknown device could still be logged in.'),
              tip: A('راجعي الأجهزة المتصلة وفعّلي التحقق بخطوتين.', 'Review logged-in devices and turn on two-step verification.') }
          ] }
      ],
      end: { title: A('اللي يفرق لو حسابك اتخترق', 'What makes the difference if your account is hacked'),
        safest: [A('اتحركي بسرعة وغيّري كلمة السر.', 'Act fast and change your password.'), A('استخدمي التطبيق أو صفحة الاسترجاع الرسمية بس.', 'Only use the app or the official recovery page.'), A('ماتديش كود التحقق لحد.', 'Never share your verification code.'), A('اخرجي من الأجهزة الغريبة وفعّلي التحقق بخطوتين.', 'Sign out unknown devices and turn on two-step verification.'), A('أمّني الإيميل ورقم الموبايل، ونبّهي صحابك.', 'Secure your email and phone number, and warn your friends.')],
        takeaways: [A('الدعم الحقيقي عمره ما بيطلب الكود أو كلمة السر.', 'Real support never asks for your code or password.'), A('الإيميل والموبايل هم مفتاح كل حساباتك.', 'Your email and phone are the keys to all your accounts.'), A('لو حسابك اتستخدم في أذى، بلّغي رسمي.', 'If your account was used to harm someone, report officially.')],
        helpText: A('روابط الاسترجاع الرسمية للمنصات موجودة في جهات المساعدة.', 'Official platform recovery links are in the help options.'),
        rows: [R.moi] }
    }
  };
  const el = document.getElementById('sim');
  if (el && TOPICS[el.dataset.topic]) window.HESim.mount('#sim', TOPICS[el.dataset.topic]);
})();
