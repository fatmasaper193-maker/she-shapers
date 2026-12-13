import html, re, os
ROOT = '/home/user/he-site/'
src = open(ROOT + 'lab-blackmail.html', encoding='utf-8').read()
HEAD = src[:src.index('<main id="main">')]
TAIL = src[src.index('</main>') + len('</main>'):]

def e(s):  # attribute-escape English
    return html.escape(s, quote=True)

PHONE = '<svg class="i" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>'
TBV = '<span class="vs vs--tbv" data-en="To be verified">بانتظار التحقق</span>'
OK = '<span class="vs vs--ok" data-en="Team to confirm">الفريق يأكده</span>'

ROWS = {
 '15115': ('المجلس القومي للمرأة · مكتب الشكاوى', 'National Council for Women · Complaints Office', 'https://unodc.org/romena/en/Stories/2020/December/egypt_-on-the-other-side-of-the-hotline---interview-with-the-head-of-complaints-office-at-the-national-council-for-women-ncw.html', 'المصدر: UNODC', 'Source: UNODC', OK),
 '108': ('وزارة الداخلية · مباحث الإنترنت', 'Ministry of Interior · Cybercrime (IT Directorate)', 'https://www.elbalad.news/7164316', 'المصدر: خبر صحفي', 'Source: news report', TBV),
 '16000': ('خط نجدة الطفل · أقل من ١٨ سنة', 'Child Helpline · under 18', 'https://www.dostor.org/5526929', 'المصدر: خبر صحفي', 'Source: news report', TBV),
}

def row(num):
    ar, en, url, sa, se, badge = ROWS[num]
    return (f'<li><div><b data-en="{e(en)}">{ar}</b><a class="src" href="{url}" target="_blank" rel="noopener" data-en="{e(se)}">{sa}</a></div>'
            f'<div class="hact"><a class="call" href="tel:{num}" dir="ltr">{PHONE}{num}</a>{badge}</div></li>')

def link(url, b_ar, b_en, s_ar, s_en):
    b = f'<b>{b_ar}</b>' if b_ar == b_en else f'<b data-en="{e(b_en)}">{b_ar}</b>'
    return f'<li><a href="{url}" target="_blank" rel="noopener">{b}<span data-en="{e(s_en)}">{s_ar}</span></a></li>'

def page(t):
    steps = '\n'.join(
        f'      <li><span class="n">{i}</span><div><h3 data-en="{e(he)}">{ha}</h3><p data-en="{e(pe)}">{pa}</p></div></li>'
        for i, (ha, he, pa, pe) in enumerate(t['steps'], 1))
    beats = '\n'.join(
        f'          <li><b dir="ltr">{tm}</b><span data-en="{e(be)}">{ba}</span></li>' for tm, ba, be in t['beats'])
    rows = '\n        '.join(row(n) for n in t['rows'])
    links = '\n        '.join(link(*l) for l in t['links'])
    vid = t['video']
    return f'''<main id="main">

<section class="bm-hero bm-hero--{t['tone']}" id="top" aria-labelledby="ld-h">
  <div class="wrap bm-narrow">
    <nav class="crumbs" aria-label="مسار الصفحة" data-en-aria-label="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span aria-hidden="true">/</span><a href="community.html" data-en="Girls' community">مجتمع البنات</a><span aria-hidden="true">/</span><a href="labs.html" data-en="Digital safety labs">معامل الأمان الرقمي</a><span aria-hidden="true">/</span><span aria-current="page" data-en="{e(t['crumb_en'])}">{t['crumb_ar']}</span></nav>
    <h1 id="ld-h" data-en="{e(t['h1_en'])}">{t['h1_ar']}</h1>
    <p class="lead" data-en="{e(t['lead_en'])}">{t['lead_ar']}</p>
    <nav class="bm-nav" aria-label="أقسام الصفحة" data-en-aria-label="On this page">
      <a href="#steps" data-en="What to do">تعملي إيه؟</a>
      <a href="#help" data-en="Where to get help">تلاقي مساعدة فين؟</a>
      <a href="#support" data-en="Request support">اطلبي دعم</a>
    </nav>
  </div>
</section>

<!-- 1. VIDEO (media slot until the final 10-second film is delivered) -->
<section class="bm-sec bm-video" id="story" aria-labelledby="story-h">
  <div class="wrap bm-narrow">
    <h2 id="story-h" class="sr-only" data-en="Awareness video">فيديو توعية</h2>
    <div class="vslot" data-video="assets/video/{vid}.mp4" style="--vc:var(--{t['tone']});--vt:var(--{t['tone']}-100)">
      <div class="vslot-art" aria-hidden="true">
        <img class="vslot-topic" src="assets/labs/{t['svg']}.svg" alt="">
        <span class="vslot-frame"><img src="assets/chars/c01.webp" alt=""></span>
      </div>
      <div class="vslot-txt">
        <span class="vslot-tag"><i aria-hidden="true"></i><span data-en="10-second awareness video · in production">فيديو توعية ١٠ ثواني · قيد الإنتاج</span></span>
        <p class="vslot-vo" data-en="{e(t['vo_en'])}">«{t['vo_ar']}»</p>
        <ol class="vslot-beats" aria-label="مشاهد الفيديو" data-en-aria-label="Video scenes">
{beats}
        </ol>
      </div>
    </div>
    <template id="vTpl">
      <div class="player vplayer" id="player" data-state="gate">
        <video controls playsinline preload="metadata" poster="assets/video/{vid}-poster.jpg" aria-label="{t['h1_ar']}" data-en-aria-label="{e(t['h1_en'])}">
          <source src="assets/video/{vid}.mp4" type="video/mp4">
          <track kind="subtitles" srclang="ar" label="العربية" src="assets/video/{vid}-ar.vtt" default>
          <track kind="subtitles" srclang="en" label="English" src="assets/video/{vid}-en.vtt">
        </video>
        <div class="pl-gate" role="group" aria-labelledby="gate-h">
          <div class="pl-gate-box">
            <h3 id="gate-h" data-en="{e(t['gate_h_en'])}">{t['gate_h_ar']}</h3>
            <p data-en="{e(t['gate_en'])}">{t['gate_ar']}</p>
            <div class="pl-gate-btns">
              <button class="btn btn--saffron" type="button" id="plStart"><svg class="i" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg> <span data-en="Watch (10 seconds)">اتفرجي (١٠ ثواني)</span></button>
              <a class="btn btn--ghost" href="#help" style="color:var(--cream);border-color:var(--cream)" data-en="Skip to help">تخطي للمساعدة</a>
            </div>
          </div>
        </div>
      </div>
    </template>
    <p class="bm-skip"><a href="#help"><span data-en="Skip the video and go to help">تخطي الفيديو وروحي للمساعدة</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></a></p>
  </div>
</section>

<!-- 2. STEPS -->
<section class="bm-sec bm-steps" id="steps" aria-labelledby="steps-h">
  <div class="wrap bm-narrow">
    <h2 id="steps-h" data-en="What should you do?">تعملي إيه؟</h2>
    <ol class="steps">
{steps}
    </ol>
  </div>
</section>

<!-- 3. HELP -->
<section class="bm-sec bm-help" id="help" aria-labelledby="help-h">
  <div class="wrap bm-narrow">
    <h2 id="help-h" data-en="Where can you get help?">تلاقي مساعدة فين؟</h2>
    <p class="bm-sub" data-en="هي is not an emergency service. Numbers marked «To be verified» will be confirmed by the team before launch.">هي مش خدمة طوارئ. الأرقام اللي عليها «بانتظار التحقق» الفريق هيأكدها قبل الإطلاق.</p>

    <div class="hcard hcard--urgent">
      <div><h3 data-en="In immediate danger">لو في خطر فوري</h3><p data-en="Police emergency">النجدة</p></div>
      <div class="hact"><a class="call" href="tel:122" dir="ltr">{PHONE}122</a>{TBV}</div>
    </div>

    <div class="hcard">
      <h3 data-en="Official reporting in Egypt">الإبلاغ الرسمي في مصر</h3>
      <ul class="rows">
        {rows}
      </ul>
    </div>

    <div class="hcard">
      <h3 data-en="{e(t['links_h_en'])}">{t['links_h_ar']}</h3>
      <ul class="links">
        {links}
      </ul>
    </div>

    <div class="hcard hcard--pending">
      <h3 data-en="Coming after verification">هتتضاف بعد التحقق</h3>
      <ul class="pending">
        <li data-en="Psychological and legal support organisations">منظمات الدعم النفسي والقانوني</li>
        <li data-en="{e(t['law_en'])}">{t['law_ar']}</li>
      </ul>
      {TBV}
    </div>
  </div>
</section>

<!-- 4. FORM -->
<section class="bm-sec bm-form" id="support" aria-labelledby="form-h">
  <div class="wrap bm-narrow">
    <h2 id="form-h" data-en="Request support">اطلبي دعم</h2>
    <p class="bm-sub" data-en="Tell us how to reach you safely. Everything else is optional.">قوليلنا نوصلك إزاي بأمان. وكل الباقي اختياري.</p>

    <ol class="next" aria-label="إيه اللي بيحصل بعد ما تبعتي" data-en-aria-label="What happens after you send">
      <li><b>1</b><span data-en="A trained team member reads your request privately.">حد من الفريق بيقرا طلبك بسرية.</span></li>
      <li><b>2</b><span data-en="They contact you only the way you chose.">بيتواصل معاكِ بالطريقة اللي اخترتيها بس.</span></li>
      <li><b>3</b><span data-en="Together you agree on your next step. Response time: to be confirmed.">تتفقوا سوا على خطوتك الجاية. مدة الرد: بانتظار تأكيد الفريق.</span></li>
    </ol>

    <form class="sform" id="sForm" novalidate>
      <p class="demo-note" data-en="Demo version: this form doesn't send any data yet.">نسخة تجريبية: النموذج ده لسه مش بيبعت أي بيانات.</p>
      <div class="field">
        <label for="sfName" data-en="Name or nickname (optional)">اسمك أو اسم مستعار (اختياري)</label>
        <input id="sfName" name="name" autocomplete="off">
      </div>
      <fieldset class="field">
        <legend data-en="How should we reach you?">نوصلك إزاي؟</legend>
        <div class="seg" id="sfMethod">
          <label><input type="radio" name="method" value="whatsapp" checked><span data-en="WhatsApp">واتساب</span></label>
          <label><input type="radio" name="method" value="call"><span data-en="Call">مكالمة</span></label>
          <label><input type="radio" name="method" value="email"><span data-en="Email">إيميل</span></label>
        </div>
      </fieldset>
      <div class="field">
        <label for="sfContact" id="sfContactL">رقم الواتساب</label>
        <input id="sfContact" name="contact" inputmode="tel" dir="ltr" autocomplete="off" aria-describedby="sfContactE">
        <p class="err" id="sfContactE" hidden></p>
      </div>
      <label class="check"><input type="checkbox" name="nomsg" id="sfNoMsg"><span data-en="Don't leave messages or voicemails">ماتسيبوش رسايل أو فويس</span></label>
      <div class="field">
        <label for="sfDesc" data-en="Anything you'd like us to know? (optional)">حابة تقولي حاجة؟ (اختياري)</label>
        <textarea id="sfDesc" name="desc" rows="3" maxlength="600" aria-describedby="sfDescH"></textarea>
        <p class="hint" id="sfDescH" data-en="{e(t['hint_en'])}">{t['hint_ar']}</p>
      </div>
      <label class="check consent"><input type="checkbox" id="sfConsent" required aria-describedby="sfConsentE"><span data-en="I agree to be contacted this way. My details are used only for this request and never shared.">موافقة إنكم تتواصلوا معايا بالطريقة دي. بياناتي للطلب ده بس، ومش هتتشارك.</span></label>
      <p class="err" id="sfConsentE" hidden></p>
      <button class="btn btn--lg" type="submit"><span data-en="Send request">ابعتي الطلب</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></button>
    </form>

    <div class="sdone" id="sDone" hidden tabindex="-1">
      <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
      <h3 data-en="We received your request">وصلنا طلبك</h3>
      <p data-en="Thank you for trusting us. Someone from the team will reach you the way you chose. If you are in danger now, call 122.">شكرًا إنك وثقتي فينا. حد من الفريق هيتواصل معاكِ بالطريقة اللي اخترتيها. لو في خطر دلوقتي، اتصلي بـ 122.</p>
      <p class="demo-note" data-en="Demo version: nothing was sent or saved.">نسخة تجريبية: مفيش بيانات اتبعتت أو اتسجلت.</p>
      <div class="done-btns">
        <a class="btn btn--ghost" href="labs.html" data-en="Back to the labs">ارجعي للمعامل</a>
        <button class="btn btn--coral" type="button" data-open-help data-en="Need help">محتاجة مساعدة</button>
      </div>
    </div>
  </div>
</section>
</main>'''

HINT_AR = 'مش لازم تفاصيل. وماتبعتيش أبدًا كلمات سر أو صور خاصة، هنا أو لأي حد.'
HINT_EN = 'No details needed. Never send passwords or private photos, here or to anyone.'
IG = ('https://help.instagram.com/', 'مركز مساعدة إنستجرام', 'Instagram Help Centre', 'بلّغي عن تعليق أو حساب، أو اعملي Restrict.', 'Report a comment or account, or use Restrict.')

TOPICS = {
 'lab-cyberbullying': dict(
   tone='coral', svg='bully', video='cyberbullying-story',
   title_ar='التنمر الإلكتروني', title_en='Cyberbullying',
   crumb_ar='التنمر الإلكتروني', crumb_en='Cyberbullying',
   h1_ar='التنمر الإلكتروني', h1_en='Cyberbullying',
   lead_ar='الكلام الجارح أونلاين مش مجرد كلام، ومش ذنبك. خدي الخطوات واحدة واحدة.',
   lead_en='Hurtful words online are not "just words", and they are not your fault. Take it one step at a time.',
   vo_ar='الكلام الجارح على الإنترنت مش مجرد كلام.. من حقك تحمي نفسك، وتطلبي الدعم. إنتِ مش لوحدك.',
   vo_en='"Hurtful words online are not just words. You have the right to protect yourself and ask for support. You are not alone."',
   beats=[('0–3s', 'نور مرتاحة وبتقلّب في موبايلها', 'Noor relaxes, scrolling her phone'),
          ('3–7s', 'تعليقات جارحة وإشعارات ورا بعض، ووشها بيتغير', 'Hurtful comments and alerts pile up; her face falls'),
          ('7–10s', 'صاحبتها جنبها، ونور بتبلّغ وبترجع تبتسم', 'A friend by her side; Noor reports and smiles again')],
   gate_h_ar='قبل ما تتفرجي', gate_h_en='Before you watch',
   gate_ar='الفيديو القصير ده فيه تعليقات جارحة لبنت أونلاين، وممكن يفكّرك بمواقف صعبة.',
   gate_en='This short video shows hurtful comments aimed at a girl online. It may bring up difficult memories.',
   steps=[
    ('افتكري إنه مش ذنبك', "Remember it's not your fault", 'اللي بيتنمر هو المسؤول عن كلامه، مش إنتِ.', 'The bully is responsible for their words, not you.'),
    ('ماترديش على التنمر', "Don't reply to the bullying", 'الرد غالبًا بيزوّد الهجوم. خدي نفس وابعدي شوية.', 'Replying usually makes it worse. Breathe and step away.'),
    ('احفظي الأدلة', 'Save the evidence', 'سكرين شوت للتعليقات والرسايل واسم الحساب والتاريخ، قبل ما تتمسح.', 'Screenshot the comments, messages, account name and date before they disappear.'),
    ('بلّغي عن التعليق أو الحساب', 'Report the comment or account', 'من زرار الإبلاغ في المنصة، بعد ما تحفظي الأدلة.', "Use the platform's report button after saving the evidence."),
    ('اتحكمي مين يوصلك', 'Control who can reach you', 'بلوك أو Restrict أو Mute، وقفّلي التعليقات أو خلّي حسابك خاص.', 'Block, restrict or mute, and limit comments or make your account private.'),
    ('احكي لحد بتثقي فيه', 'Tell someone you trust', 'صاحبة، حد من أهلك، أو مدرّسة. مش لازم تشيلي ده لوحدك.', "A friend, family member or teacher. You don't have to carry this alone."),
    ('اهتمي بنفسك', 'Look after yourself', 'خدي بريك من الموبايل، ولو الضغط كبير اطلبي دعم نفسي.', 'Take a break from your phone, and ask for emotional support if it feels heavy.'),
    ('لو فيه تهديد، بلّغي رسمي', 'If there are threats, report officially', 'التهديد أو نشر صورك من غير إذن مش تنمر عادي. شوفي الجهات اللي تحت.', 'Threats or sharing your photos without consent go beyond bullying. See the channels below.'),
   ],
   rows=['108', '15115', '16000'],
   links_h_ar='بلّغي المنصة', links_h_en='Report it on the platform',
   links=[IG,
     ('https://www.facebook.com/help/', 'مركز مساعدة فيسبوك', 'Facebook Help Centre', 'بلّغي عن تنمر أو تحرش.', 'Report bullying or harassment.'),
     ('https://www.tiktok.com/safety/en-nz/bullying-prevention/', 'تيك توك · منع التنمر', 'TikTok · Bullying prevention', 'أدوات التعليقات والبلوك والإبلاغ.', 'Comment controls, blocking and reporting.'),
     ('https://support.tiktok.com/en/safety-hc/report-a-problem/report-a-video', 'تيك توك · الإبلاغ عن فيديو', 'TikTok · Report a video', 'خطوات الإبلاغ عن فيديو مسيء.', 'How to report a harmful video.')],
   law_ar='حقك في القانون المصري لو التنمر وصل لتهديد أو تشهير', law_en='Your rights under Egyptian law if bullying becomes threats or defamation',
   hint_ar=HINT_AR, hint_en=HINT_EN,
   search='Calm Arabic-first page about cyberbullying: a slot for a 10-second awareness video, eight numbered safety steps, verified reporting channels with verification labels, platform reporting links, and a short privacy-conscious support form.'),

 'lab-ai-fake-photos': dict(
   tone='violet', svg='aifake', video='ai-fake-photos-story',
   title_ar='الصور المفبركة بالذكاء الاصطناعي', title_en='AI fake photos',
   crumb_ar='الصور المفبركة', crumb_en='AI fake photos',
   h1_ar='الصور المفبركة بالذكاء الاصطناعي', h1_en='AI fake photos',
   lead_ar='مش كل صورة بتشوفيها حقيقية. ولو حد فبرك صورتك، ده مش ذنبك.',
   lead_en="Not every photo you see is real. If someone faked a photo of you, it's not your fault.",
   vo_ar='مش كل صورة بتشوفيها حقيقية.. ولو حد استخدم صورتك بشكل مزيف، ده مش ذنبك. من حقك تطلبي المساعدة.',
   vo_en='"Not every photo you see is real. If someone used your photo in a fake way, it\'s not your fault. You have the right to ask for help."',
   beats=[('0–3s', 'نور بتشوف بوست فيه صورة ليها', 'Noor spots a post with a photo of her'),
          ('3–7s', 'بتقرّب وتكتشف إنها متفبركة، دهشة وقلق، والصورة نفسها مغطّاة', 'She zooms in: it is manipulated. Shock and worry; the image stays blurred'),
          ('7–10s', 'بتضغط «إبلاغ»، ورسالة طمأنة', 'She taps "Report"; a reassuring message')],
   gate_h_ar='قبل ما تتفرجي', gate_h_en='Before you watch',
   gate_ar='الفيديو بيوري بنت بتكتشف صورة متفبركة ليها. مفيش فيه أي صور حساسة.',
   gate_en='This video shows a girl discovering a manipulated photo of herself. It contains no explicit images.',
   steps=[
    ('افتكري إنه مش ذنبك', "Remember it's not your fault", 'اللي فبرك الصورة ونشرها هو اللي غلطان.', 'Whoever faked and shared the photo is the one in the wrong.'),
    ('ماتشيريش الصورة', "Don't share the image", 'حتى عشان تثبتي إنها مزيفة. المشاركة بتزوّد انتشارها.', 'Not even to prove it is fake. Sharing spreads it further.'),
    ('احفظي الأدلة', 'Save the evidence', 'رابط البوست واسم الحساب والتاريخ، وسكرين شوت للصفحة.', 'The post link, account name, date and a screenshot of the page.'),
    ('بلّغي المنصة', 'Report it to the platform', 'من زرار الإبلاغ، واختاري السبب الأقرب زي انتحال الشخصية أو المحتوى المزيف.', 'Use the report button and pick the closest reason, such as impersonation or fake content.'),
    ('اطلبي حذفها من البحث', 'Ask for removal from search', 'جوجل عندها طلب لإزالة الصور الجنسية المزيفة من نتايج البحث. الرابط تحت.', 'Google has a request to remove fake sexual images from search results. Link below.'),
    ('لو فيه تهديد أو طلب فلوس', 'If there are threats or demands', 'ماتدفعيش وماتبعتيش حاجة. شوفي <a href="lab-blackmail.html">صفحة الابتزاز</a>.', 'Don\'t pay or send anything. See the <a href="lab-blackmail.html">blackmail page</a>.'),
    ('احكي لحد بتثقي فيه', 'Tell someone you trust', 'وجود حد جنبك بيفرق، وممكن يساعدك في البلاغ.', 'Having someone with you helps, and they can help you report.'),
    ('بلّغي الجهات الرسمية', 'Report to the authorities', 'شوفي الجهات اللي تحت.', 'See the channels below.'),
   ],
   rows=['108', '15115', '16000'],
   links_h_ar='احذفي أو امنعي نشر الصورة', links_h_en='Remove or stop the image online',
   links=[('https://support.google.com/websearch/answer/9116649', 'جوجل · إزالة الصور المزيفة', 'Google · Remove fake explicit images', 'طلب حذف صور جنسية مزيفة ليكِ من نتايج البحث.', 'Request removal of fake sexual images of you from search.'),
     ('https://stopncii.org/', 'StopNCII.org', 'StopNCII.org', 'بيمنع نشر صور خاصة على المنصات المشاركة، والصور مابتخرجش من موبايلك.', 'Stops private images being shared on partner platforms. Images stay on your phone.'),
     ('https://takeitdown.ncmec.org/', 'Take It Down', 'Take It Down', 'لو إنتِ أقل من ١٨ سنة.', 'If you are under 18.'),
     IG],
   law_ar='حقك في القانون المصري لو صورتك اتفبركت أو اتنشرت', law_en='Your rights under Egyptian law if your photo is faked or shared',
   hint_ar='مش لازم تفاصيل. وماتبعتيش أبدًا الصورة نفسها أو كلمات سر، هنا أو لأي حد.',
   hint_en='No details needed. Never send the image itself or any passwords, here or to anyone.',
   search='Calm Arabic-first page about AI-manipulated photos: a slot for a 10-second awareness video, eight numbered steps, verified reporting channels with verification labels, image-removal links, and a short privacy-conscious support form.'),

 'lab-account-hacking': dict(
   tone='saffron', svg='hack', video='account-hacking-story',
   title_ar='اختراق الحسابات', title_en='Account hacking',
   crumb_ar='اختراق الحسابات', crumb_en='Account hacking',
   h1_ar='اختراق الحسابات', h1_en='Account hacking',
   lead_ar='ماتتوتريش. فيه خطوات واضحة ترجّعي بيها حسابك وتأمّنيه.',
   lead_en="Don't panic. There are clear steps to get your account back and secure it.",
   vo_ar='لو حسابك اتعرض للاختراق، ماتتوتريش.. فيه خطوات تقدري تاخديها عشان تأمّني حسابك وتستعيدي السيطرة.',
   vo_en='"If your account gets hacked, don\'t panic. There are steps you can take to secure your account and take back control."',
   beats=[('0–3s', 'تنبيه دخول غريب من جهاز مش بتاعها', 'An unexpected login alert from an unknown device'),
          ('3–6s', '«كلمة السر غلط»، والحساب مقفول', '"Wrong password" and she is locked out'),
          ('6–10s', 'قفل ودرع وتحقق بخطوتين، ونور بترجع حسابها', 'Lock, shield and two-step verification; Noor gets back in')],
   gate_h_ar='فيديو قصير', gate_h_en='Short video',
   gate_ar='١٠ ثواني عن بنت حسابها اتخترق، وإزاي بترجّعه.',
   gate_en='10 seconds about a girl whose account was hacked, and how she gets it back.',
   steps=[
    ('ماتتوتريش واتحركي بسرعة', "Stay calm and act fast", 'كل ما تبدئي أسرع، كل ما يبقى أسهل ترجّعي حسابك.', 'The sooner you start, the easier it is to recover your account.'),
    ('غيّري كلمة السر فورًا', 'Change your password now', 'لو لسه تقدري تدخلي: كلمة سر جديدة وقوية، ومختلفة عن أي حساب تاني.', "If you can still log in: a new, strong password you don't use anywhere else."),
    ('استخدمي صفحة الاسترجاع الرسمية', 'Use the official recovery page', 'لو مش قادرة تدخلي، ابدئي من «نسيت كلمة السر» أو روابط المساعدة اللي تحت.', "If you're locked out, start from \"Forgot password\" or the help links below."),
    ('ماتديش الكود لحد', 'Never share your code', 'كود التحقق ليكِ إنتِ بس، حتى لو حد قال إنه من الدعم الفني.', 'Your verification code is for you only, even if someone claims to be support.'),
    ('اخرجي من الأجهزة الغريبة', 'Log out unknown devices', 'من إعدادات الأمان، شوفي الأجهزة المتصلة واعملي خروج من أي جهاز مش بتاعك.', "In security settings, review connected devices and log out any that aren't yours."),
    ('فعّلي التحقق بخطوتين', 'Turn on two-step verification', 'عشان محدش يدخل حتى لو عرف كلمة السر.', 'So no one gets in even if they know your password.'),
    ('أمّني الإيميل ورقم الموبايل', 'Secure your email and number', 'دول مفتاح كل حساباتك. اتأكدي إنهم بتوعك وإن ليهم كلمة سر قوية.', 'They unlock all your accounts. Make sure they are yours and well protected.'),
    ('نبّهي صحابك', 'Warn your friends', 'قوليلهم مايردوش على أي رسايل غريبة من حسابك. ولو اتستخدم في أذى، بلّغي رسمي.', 'Ask them to ignore odd messages from your account. If it was used to harm, report officially.'),
   ],
   rows=['108', '15115', '16000'],
   links_h_ar='استرجعي حسابك', links_h_en='Recover your account',
   links=[('https://www.meta.com/help/policies/539039418231124/', 'ميتا · حساب مخترق', 'Meta · Hacked account', 'لحسابات فيسبوك وإنستجرام اللي حد دخلها من غير إذن.', 'For Facebook and Instagram accounts someone accessed without permission.'),
     ('https://support.google.com/accounts/answer/6294825', 'جوجل · تأمين حساب مخترق', 'Google · Secure a hacked account', 'خطوات تأمين حساب جوجل أو جيميل.', 'Steps to secure a Google or Gmail account.'),
     ('https://support.google.com/accounts/answer/7682439', 'جوجل · استرجاع الحساب', 'Google · Recover your account', 'لو مش قادرة تدخلي حسابك.', "If you can't sign in."),
     IG],
   law_ar='حقك في القانون المصري لو حسابك اتخترق أو اتستخدم في أذى', law_en='Your rights under Egyptian law if your account is hacked or misused',
   hint_ar='مش لازم تفاصيل. وماتبعتيش أبدًا كلمة السر أو كود التحقق، هنا أو لأي حد.',
   hint_en='No details needed. Never send your password or verification code, here or to anyone.',
   search='Calm Arabic-first page about account hacking: a slot for a 10-second awareness video, eight numbered recovery steps, verified reporting channels with verification labels, official recovery links, and a short privacy-conscious support form.'),
}

for name, t in TOPICS.items():
    head = HEAD
    head = re.sub(r'data-title-ar="[^"]*" data-title-en="[^"]*"', f'data-title-ar="{t["title_ar"]} · هي Shapes" data-title-en="{e(t["title_en"])} · هي Shapes"', head, count=1)
    head = re.sub(r'<title>[^<]*</title>', f'<title>{t["title_ar"]} · هي Shapes</title>', head, count=1)
    head = re.sub(r'<meta name="claude:search" content="[^"]*">', f'<meta name="claude:search" content="{e(t["search"])}">', head, count=1)
    tail = TAIL.replace('js/lab-blackmail.js', 'js/lab-detail.js')
    open(ROOT + name + '.html', 'w', encoding='utf-8').write(head + page(t) + tail)
    print('wrote', name)
