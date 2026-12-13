import re, html
ROOT = '/home/user/he-site/'
src = open(ROOT + 'community.html', encoding='utf-8').read()
HEAD = src[:src.index('<main id="main">')]
TAIL = src[src.index('</main>') + len('</main>'):]

EXTRA_SYMBOLS = '''<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></symbol>
<symbol id="i-bookmark" viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4z"/></symbol>
<symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
'''

def e(s): return html.escape(s, quote=True)

def build(name, title_ar, title_en, search, current, main, sheets, script):
    h = HEAD
    h = re.sub(r'data-title-ar="[^"]*" data-title-en="[^"]*"', f'data-title-ar="{title_ar} · هي Shapes" data-title-en="{e(title_en)} · هي Shapes"', h, count=1)
    h = re.sub(r'<title>[^<]*</title>', f'<title>{title_ar} · هي Shapes</title>', h, count=1)
    h = re.sub(r'<meta name="claude:search" content="[^"]*">', f'<meta name="claude:search" content="{e(search)}">', h, count=1)
    h = h.replace('<link rel="stylesheet" href="css/community.css">', '<link rel="stylesheet" href="css/pages.css">')
    h = h.replace('</svg>\n\n<header', EXTRA_SYMBOLS + '</svg>\n\n<header', 1)
    h = h.replace(' aria-current="page"', '')
    h = h.replace('<a href="index.html#events" data-en="Events">', '<a href="events.html" data-en="Events">')
    if current == 'events':
        h = h.replace('<a href="events.html" data-en="Events">', '<a href="events.html" aria-current="page" data-en="Events">')
    else:
        h = h.replace('<a href="community.html" data-en="Girls\' community">', '<a href="community.html" aria-current="page" data-en="Girls\' community">')
    t = TAIL.replace('<button class="ai-fab"', sheets + '\n<button class="ai-fab"', 1)
    t = t.replace('<script src="js/assistant.js"></script>', f'<script src="js/assistant.js"></script>\n<script src="js/{script}"></script>')
    assert '<header' in h and script in t
    open(ROOT + name, 'w', encoding='utf-8').write(h + main + t)
    print('wrote', name)

def hero(tone, crumb_ar, crumb_en, h1_ar, h1_en, lead_ar, lead_en, photo, ctas, points):
    pts = ''.join(f'<li><svg class="i"><use href="#{ic}"/></svg><span data-en="{e(en)}">{ar}</span></li>' for ic, ar, en in points)
    return f'''<section class="pg-hero pg-hero--{tone}" id="top" aria-labelledby="pg-h">
  <div class="wrap pg-hero-grid">
    <div class="pg-hero-txt">
      <nav class="crumbs" aria-label="مسار الصفحة" data-en-aria-label="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span aria-hidden="true">/</span><a href="community.html" data-en="Girls' community">مجتمع البنات</a><span aria-hidden="true">/</span><span aria-current="page" data-en="{e(crumb_en)}">{crumb_ar}</span></nav>
      <h1 id="pg-h" data-en="{e(h1_en)}">{h1_ar}</h1>
      <p class="lead" data-en="{e(lead_en)}">{lead_ar}</p>
      {ctas}
      <ul class="pg-points">{pts}</ul>
    </div>
    <figure class="pg-photo" aria-hidden="true"><img src="assets/photos/{photo}" alt=""></figure>
  </div>
</section>
'''

def demo(ar, en):
    return f'''<div class="pg-demo"><div class="wrap"><svg class="i"><use href="#i-info"/></svg><p data-en="{e(en)}">{ar}</p></div></div>
'''

# ---------------- Opportunities ----------------
opp_main = '<main id="main">\n\n' + hero('saffron', 'الفرص', 'Opportunities', 'الفرص', 'Opportunities',
  'شغل وتدريبات ومنح تناسب ظروفك. تصفحي براحتك من غير حساب، والحساب بس لو حابة تحفظي فرصة.',
  'Jobs, trainings and grants that fit your life. Browse freely without an account; you only need one to save an opportunity.',
  'cg-opps.webp', '<a class="btn btn--lg" href="#list"><span data-en="Browse opportunities">تصفحي الفرص</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></a>',
  [('i-check', 'التصفح من غير حساب', 'Browse without an account'), ('i-check', 'فلاتر لظروفك', 'Filters for your situation'), ('i-check', 'التقديم على موقع الجهة', "Apply on the organisation's site")]) + \
  demo('الفرص والجهات المعروضة هنا أمثلة للتصميم بس، ومش فرص حقيقية.', 'The opportunities and organisations shown here are design samples only, not real openings.') + '''
<section class="pg-sec" id="list" aria-labelledby="list-h">
  <div class="wrap">
    <h2 id="list-h" class="sr-only" data-en="Opportunities list">قائمة الفرص</h2>
    <div class="pg-tools">
      <label class="pg-search"><svg class="i"><use href="#i-search"/></svg><span class="sr-only" data-en="Search opportunities">ابحثي في الفرص</span><input id="oQ" type="search" placeholder="ابحثي بالاسم أو المجال أو الجهة" data-en-placeholder="Search by title, field or organisation" autocomplete="off"></label>
      <div class="pg-tabs" role="group" aria-label="نوع الفرصة" data-en-aria-label="Opportunity type" id="oType">
        <button type="button" data-v="all" aria-pressed="true" data-en="All">الكل</button>
        <button type="button" data-v="job" aria-pressed="false" data-en="Jobs">وظائف</button>
        <button type="button" data-v="training" aria-pressed="false" data-en="Trainings">تدريبات</button>
        <button type="button" data-v="grant" aria-pressed="false" data-en="Grants">منح</button>
      </div>
      <div class="pg-chips" role="group" aria-label="فلاتر" data-en-aria-label="Filters" id="oFlags">
        <button type="button" data-f="remote" aria-pressed="false" data-en="Remote">عن بُعد</button>
        <button type="button" data-f="near" aria-pressed="false" data-en="Near me (Tanta)">قريبة مني (طنطا)</button>
        <button type="button" data-f="noexp" aria-pressed="false" data-en="No experience needed">من غير خبرة</button>
        <button type="button" data-f="flex" aria-pressed="false" data-en="Flexible hours">ساعات مرنة</button>
        <button type="button" data-f="access" aria-pressed="false" data-en="Open to women with disabilities">متاحة لذوات الإعاقة</button>
      </div>
    </div>
    <div class="pg-count"><p id="oCount" aria-live="polite"></p><button class="pg-clear" type="button" id="oClear" hidden data-en="Clear filters">امسحي الفلاتر</button></div>
    <ul class="opp-grid" id="oList"></ul>
    <p class="pg-note" data-en="«Near me» is shown as Tanta for now, until the team confirms how location will work.">«قريبة مني» معروضة مبدئيًا على طنطا، لحد ما الفريق يأكد طريقة تحديد المكان.</p>
  </div>
</section>

<section class="pg-sec pg-sec--soft" aria-labelledby="tip-h">
  <div class="wrap pg-tip">
    <span class="pg-tip-ic"><svg class="i"><use href="#i-shield"/></svg></span>
    <div>
      <h2 id="tip-h" data-en="Before you apply">قبل ما تقدّمي</h2>
      <p data-en="A real opportunity never asks you to pay to apply, or for your passwords. If something feels off, ask us or open «Need help?».">الفرصة الحقيقية عمرها ما تطلب منك فلوس عشان تقدّمي، ولا كلمات السر بتاعتك. لو حاجة مش مريحاكِ، اسأليننا أو افتحي «محتاجة مساعدة».</p>
    </div>
  </div>
</section>
</main>'''

opp_sheets = '''<div class="sheet" id="oSheet" role="dialog" aria-modal="true" aria-labelledby="oS-h">
  <div class="sheet-box pg-detail">
    <div class="sheet-head">
      <div><span class="chip" id="oS-type"></span><h2 id="oS-h"></h2><p class="pg-org" id="oS-org"></p></div>
      <button class="x" data-close aria-label="إغلاق" data-en-aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button>
    </div>
    <dl class="pg-facts" id="oS-facts"></dl>
    <div><h3 data-en="About">عن الفرصة</h3><p id="oS-about"></p></div>
    <div><h3 data-en="Requirements">المطلوب</h3><ul class="pg-list" id="oS-req"></ul></div>
    <p class="pg-demo-note" data-en="Sample: the application link will be added with real opportunities.">مثال للتصميم: رابط التقديم هيتضاف مع الفرص الحقيقية.</p>
    <div class="pg-actions">
      <button class="btn btn--lg" type="button" id="oS-apply"><span data-en="Apply on the organisation's site">قدّمي على موقع الجهة</span> <span aria-hidden="true">↗</span></button>
      <button class="btn btn--ghost" type="button" id="oS-save"><svg class="i"><use href="#i-bookmark"/></svg><span data-en="Save">احفظي</span></button>
    </div>
    <p class="tiny" data-en="Saving needs an account. Browsing and applying don't.">الحفظ بس محتاج حساب. التصفح والتقديم لأ.</p>
  </div>
</div>
'''

# ---------------- Events ----------------
reg_sheet = TAIL_REG = None
idx = open(ROOT + 'index.html', encoding='utf-8').read()
a = idx.index('<div class="sheet" id="regSheet"'); b = idx.index('<button class="ai-fab"', a)
reg_sheet = idx[a:b].rstrip() + '\n'

ev_main = '<main id="main">\n\n' + hero('violet', 'الفعاليات', 'Events', 'الفعاليات', 'Events',
  'ورش ولقاءات أونلاين وفي طنطا، تتعلمي فيها وتتعرفي على بنات زيك. سجّلي حضورك من غير حساب.',
  'Workshops and meetups, online and in Tanta, to learn and meet girls like you. Register to attend without an account.',
  'cg-events.webp', '<a class="btn btn--lg" href="#list"><span data-en="See upcoming events">شوفي الفعاليات الجاية</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></a>',
  [('i-check', 'اختاري الفعالية', 'Pick an event'), ('i-check', 'اكتبي اسمك ووسيلة تواصل', 'Add your name and a way to reach you'), ('i-check', 'هيوصلك التأكيد', 'Get your confirmation')]) + \
  demo('الفعاليات المعروضة أمثلة للتصميم بس، ومش مواعيد حقيقية أو مؤكدة.', 'The events shown are design samples only, not real or confirmed dates.') + '''
<section class="pg-sec" id="list" aria-labelledby="list-h">
  <div class="wrap">
    <h2 id="list-h" class="pg-h2" data-en="Upcoming events">الفعاليات الجاية</h2>
    <div class="pg-tools pg-tools--ev">
      <div class="pg-filter"><span class="pg-flabel" id="fl-type" data-en="Type">النوع</span>
        <div class="pg-tabs" role="group" aria-labelledby="fl-type" id="eType">
          <button type="button" data-v="all" aria-pressed="true" data-en="All">الكل</button>
          <button type="button" data-v="workshop" aria-pressed="false" data-en="Workshops">ورش</button>
          <button type="button" data-v="meetup" aria-pressed="false" data-en="Meetups">لقاءات</button>
        </div></div>
      <div class="pg-filter"><span class="pg-flabel" id="fl-date" data-en="When">إمتى</span>
        <div class="pg-tabs" role="group" aria-labelledby="fl-date" id="eDate">
          <button type="button" data-v="all" aria-pressed="true" data-en="Any time">أي وقت</button>
          <button type="button" data-v="week" aria-pressed="false" data-en="Next 7 days">الأسبوع ده</button>
          <button type="button" data-v="month" aria-pressed="false" data-en="Next 30 days">الشهر ده</button>
          <button type="button" data-v="later" aria-pressed="false" data-en="Later">بعد كده</button>
        </div></div>
      <div class="pg-filter"><span class="pg-flabel" id="fl-mode" data-en="Format">طريقة الحضور</span>
        <div class="pg-tabs" role="group" aria-labelledby="fl-mode" id="eMode">
          <button type="button" data-v="all" aria-pressed="true" data-en="All">الكل</button>
          <button type="button" data-v="online" aria-pressed="false" data-en="Online">أونلاين</button>
          <button type="button" data-v="inperson" aria-pressed="false" data-en="In person">حضوري</button>
        </div></div>
    </div>
    <div class="pg-count"><p id="eCount" aria-live="polite"></p><button class="pg-clear" type="button" id="eClear" hidden data-en="Clear filters">امسحي الفلاتر</button></div>
    <div class="ev-grid" id="eList"></div>
  </div>
</section>
</main>'''

ev_sheets = '''<div class="sheet" id="eSheet" role="dialog" aria-modal="true" aria-labelledby="eS-h">
  <div class="sheet-box pg-detail">
    <div class="sheet-head">
      <div><span class="chip chip--cream" id="eS-type"></span><h2 id="eS-h"></h2></div>
      <button class="x" data-close aria-label="إغلاق" data-en-aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button>
    </div>
    <dl class="pg-facts" id="eS-facts"></dl>
    <div><h3 data-en="About this event">عن الفعالية</h3><p id="eS-about"></p></div>
    <div><h3 data-en="What you'll get">هتطلعي بإيه</h3><ul class="pg-list" id="eS-out"></ul></div>
    <div><h3 data-en="Who it's for">مناسبة لمين</h3><p id="eS-for"></p></div>
    <p class="pg-demo-note" data-en="Sample event for design only.">فعالية تجريبية للتصميم بس.</p>
    <div class="pg-actions"><button class="btn btn--lg" type="button" id="eS-reg" data-en="Register to attend">سجّلي حضورك</button></div>
  </div>
</div>
''' + reg_sheet

# ---------------- Safe space ----------------
ss_main = '<main id="main">\n\n' + hero('teal', 'المساحة الآمنة', 'Safe space', 'المساحة الآمنة', 'Safe space',
  'مكان تسألي فيه وتحكي تجربتك من غير ما تقولي إنتِ مين. هنا محدش بيحكم عليكِ، وكل بوست بيتراجع قبل ما ينزل.',
  "A place to ask and share your story without saying who you are. No one judges you here, and every post is reviewed before it appears.",
  'cg-safe.webp', '<div class="pg-ctas"><button class="btn btn--lg" type="button" data-compose><svg class="i"><use href="#i-plus"/></svg><span data-en="Start a discussion">ابدئي موضوع</span></button><a class="btn btn--ghost btn--lg" href="#rules" data-en="Read the rules">اقرئي القواعد</a></div>',
  [('i-eye', 'من غير اسم أو باسم مستعار', 'Anonymous or with a nickname'), ('i-shield', 'كل بوست بيتراجع قبل النشر', 'Every post is reviewed first'), ('i-flag', 'تقدري تبلّغي عن أي بوست أو رد', 'Report any post or reply')]) + \
  demo('المواضيع والردود المعروضة أمثلة للتصميم بس، ومش كلام بنات حقيقيات.', "The posts and replies shown are design samples only, not real members' words.") + '''
<section class="pg-sec" id="list" aria-labelledby="list-h">
  <div class="wrap ss-layout">
    <div>
      <div class="ss-head"><h2 id="list-h" class="pg-h2" data-en="Community discussions">مواضيع المجتمع</h2>
        <button class="btn btn--sm" type="button" data-compose><svg class="i"><use href="#i-plus"/></svg><span data-en="New topic">موضوع جديد</span></button></div>
      <div class="pg-tools">
        <div class="pg-tabs" role="group" aria-label="نوع الموضوع" data-en-aria-label="Topic kind" id="sKind">
          <button type="button" data-v="all" aria-pressed="true" data-en="All">الكل</button>
          <button type="button" data-v="ask" aria-pressed="false" data-en="Questions">أسئلة</button>
          <button type="button" data-v="share" aria-pressed="false" data-en="Experiences">تجارب</button>
        </div>
        <div class="pg-chips" role="group" aria-label="الموضوع" data-en-aria-label="Topic" id="sTopic"></div>
      </div>
      <ul class="ss-list" id="sList"></ul>
    </div>
    <aside class="ss-side">
      <section class="ss-card" id="rules" aria-labelledby="rules-h">
        <h2 id="rules-h" data-en="Community rules">قواعد المجتمع</h2>
        <ol class="ss-rules">
          <li data-en="<b>Respect everyone.</b> No mocking, judging or bullying.">احترمي الكل. مفيش تريقة ولا أحكام ولا تنمر.</li>
          <li data-en="<b>Keep it private.</b> Don't share names, numbers, addresses or photos, yours or anyone's.">خلّي الخصوصية أولوية. ماتشاركيش أسامي أو أرقام أو عناوين أو صور، ليكِ أو لغيرك.</li>
          <li data-en="<b>No ads or money requests.</b>">مفيش إعلانات ولا طلب فلوس.</li>
          <li data-en="<b>Reviewed first.</b> New posts appear only after moderation.">البوستات الجديدة بتظهر بعد مراجعة فريق الإشراف بس.</li>
          <li data-en="<b>Report what's wrong.</b> Any post or reply can be reported.">بلّغي عن أي حاجة غلط. أي بوست أو رد ممكن يتبلّغ عنه.</li>
        </ol>
      </section>
      <section class="ss-card ss-card--soft" aria-labelledby="priv-h">
        <h2 id="priv-h" data-en="Your privacy">خصوصيتك</h2>
        <ul class="pg-list">
          <li data-en="You don't need an account to post.">مش محتاجة حساب عشان تكتبي.</li>
          <li data-en="Notifications never show what you wrote.">الإشعارات عمرها ما بتظهر اللي كتبتيه.</li>
          <li data-en="This space doesn't replace a specialist.">المساحة دي مش بديل عن مختص.</li>
        </ul>
        <button class="btn btn--coral btn--sm" type="button" data-open-help data-en="In danger? Get help">في خطر؟ اطلبي مساعدة</button>
      </section>
    </aside>
  </div>
</section>
</main>'''

ss_sheets = '''<div class="sheet" id="cSheet" role="dialog" aria-modal="true" aria-labelledby="cS-h">
  <div class="sheet-box pg-detail">
    <div class="sheet-head">
      <h2 id="cS-h" data-en="Start a discussion">ابدئي موضوع</h2>
      <button class="x" data-close aria-label="إغلاق" data-en-aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button>
    </div>
    <div id="cRules">
      <p data-en="Before your first post, please read the community rules:">قبل أول بوست، اقرئي قواعد المجتمع:</p>
      <ol class="ss-rules ss-rules--sm">
        <li data-en="Respect everyone. No mocking, judging or bullying.">احترمي الكل. مفيش تريقة ولا أحكام ولا تنمر.</li>
        <li data-en="Don't share names, numbers, addresses or photos.">ماتشاركيش أسامي أو أرقام أو عناوين أو صور.</li>
        <li data-en="No ads or money requests.">مفيش إعلانات ولا طلب فلوس.</li>
        <li data-en="Your post appears only after review.">البوست بيظهر بعد المراجعة بس.</li>
      </ol>
      <label class="check"><input type="checkbox" id="cAgree"><span data-en="I've read the rules and agree to them">قريت القواعد وموافقة عليها</span></label>
      <p class="err" id="cAgreeE" hidden data-en="Please agree to the rules to continue.">محتاجين موافقتك على القواعد عشان تكملي.</p>
      <button class="btn btn--lg" type="button" id="cNext" data-en="Continue">كمّلي</button>
    </div>
    <form id="cForm" novalidate hidden>
      <fieldset class="field"><legend data-en="What would you like to do?">عايزة تعملي إيه؟</legend>
        <div class="seg seg--2"><label><input type="radio" name="kind" value="ask" checked><span data-en="Ask a question">أسأل سؤال</span></label><label><input type="radio" name="kind" value="share"><span data-en="Share an experience">أحكي تجربة</span></label></div>
      </fieldset>
      <fieldset class="field"><legend data-en="How should your name appear?">اسمك يظهر إزاي؟</legend>
        <div class="seg seg--2"><label><input type="radio" name="who" value="anon" checked><span data-en="Anonymous">من غير اسم</span></label><label><input type="radio" name="who" value="nick"><span data-en="Nickname">اسم مستعار</span></label></div>
      </fieldset>
      <div class="field" id="cNickW" hidden>
        <label for="cNick" data-en="Nickname">الاسم المستعار</label>
        <input id="cNick" maxlength="24" autocomplete="off" aria-describedby="cNickH">
        <p class="hint" id="cNickH" data-en="Don't use your real name.">ماتستخدميش اسمك الحقيقي.</p>
      </div>
      <div class="field"><label for="cTopic" data-en="Topic">الموضوع</label><select id="cTopic"></select></div>
      <div class="field">
        <label for="cText" data-en="What's on your mind?">إيه اللي في بالك؟</label>
        <textarea id="cText" rows="5" maxlength="1000" aria-describedby="cTextH cTextE"></textarea>
        <p class="hint" id="cTextH" data-en="No names, numbers, links or photos. Your post is reviewed before it appears.">من غير أسامي أو أرقام أو لينكات أو صور. البوست بيتراجع قبل ما يظهر.</p>
        <p class="err" id="cTextE" hidden></p>
      </div>
      <button class="btn btn--lg" type="submit"><span data-en="Send for review">ابعتي للمراجعة</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></button>
    </form>
    <div id="cDone" hidden class="pg-done" tabindex="-1">
      <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
      <h3 data-en="Sent for review">وصل للمراجعة</h3>
      <p data-en="Your post will appear once the moderation team approves it. Until then, no one else can see it.">بوستك هيظهر أول ما فريق الإشراف يوافق عليه. لحد كده محدش غيرك يقدر يشوفه.</p>
      <p class="pg-demo-note" data-en="Demo version: nothing was sent or saved.">نسخة تجريبية: مفيش حاجة اتبعتت أو اتسجلت.</p>
      <button class="btn btn--ghost" type="button" data-close data-en="Back to discussions">ارجعي للمواضيع</button>
    </div>
  </div>
</div>

<div class="sheet" id="rSheet" role="dialog" aria-modal="true" aria-labelledby="rS-h">
  <div class="sheet-box pg-detail">
    <div class="sheet-head">
      <h2 id="rS-h" data-en="Report">بلّغي</h2>
      <button class="x" data-close aria-label="إغلاق" data-en-aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button>
    </div>
    <form id="rForm" novalidate>
      <fieldset class="field"><legend data-en="What's wrong?">إيه المشكلة؟</legend>
        <div class="ss-reasons">
          <label class="check"><input type="radio" name="why" value="abuse"><span data-en="Bullying or abuse">تنمر أو إساءة</span></label>
          <label class="check"><input type="radio" name="why" value="privacy"><span data-en="Shares personal information">فيه بيانات شخصية</span></label>
          <label class="check"><input type="radio" name="why" value="harm"><span data-en="Inappropriate or harmful">محتوى غير لائق أو مؤذي</span></label>
          <label class="check"><input type="radio" name="why" value="spam"><span data-en="Ad or scam">إعلان أو نصب</span></label>
          <label class="check"><input type="radio" name="why" value="other"><span data-en="Something else">حاجة تانية</span></label>
        </div>
      </fieldset>
      <p class="err" id="rErr" hidden data-en="Please choose a reason.">اختاري سبب.</p>
      <p class="hint" data-en="Your report goes to the moderation team.">البلاغ بيروح لفريق الإشراف.</p>
      <button class="btn btn--lg" type="submit" data-en="Send report">ابعتي البلاغ</button>
    </form>
    <div id="rDone" hidden class="pg-done" tabindex="-1">
      <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
      <h3 data-en="Thank you">شكرًا ليكِ</h3>
      <p data-en="The moderation team will review it. Moderation steps are being confirmed by the team.">فريق الإشراف هيراجعه. خطوات الإشراف لسه بيأكدها الفريق.</p>
      <p class="pg-demo-note" data-en="Demo version: nothing was sent.">نسخة تجريبية: مفيش حاجة اتبعتت.</p>
      <button class="btn btn--ghost" type="button" data-close data-en="Close">قفلي</button>
    </div>
  </div>
</div>
'''

build('opportunities.html', 'الفرص', 'Opportunities',
      'Arabic-first opportunities page: hero with photo, search, type tabs (jobs, trainings, grants), filters (remote, near me, no experience, flexible hours, accessible), sample opportunity cards with deadline and a details sheet with apply and save (account needed to save).',
      'community', opp_main, opp_sheets, 'opportunities.js')
build('events.html', 'الفعاليات', 'Events',
      'Arabic-first events page: hero with photo, filters for type, date and attendance format, sample workshop and meetup cards, an event details sheet and guest registration without an account.',
      'events', ev_main, ev_sheets, 'events.js')
build('safe-space.html', 'المساحة الآمنة', 'Safe space',
      'Arabic-first moderated safe space: warm hero, sample discussions filterable by questions/experiences and topic, anonymous or nickname posting after accepting the rules, review-before-publish, replies and private reporting, community rules and privacy reminders.',
      'community', ss_main, ss_sheets, 'safe-space.js')
