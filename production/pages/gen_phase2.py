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
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></symbol>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19V5"/></symbol>
<symbol id="i-hand" viewBox="0 0 24 24"><path d="M7 11V6a2 2 0 014 0v4M11 10V4a2 2 0 014 0v6M15 10V6a2 2 0 014 0v7a7 7 0 01-7 7h-1a6 6 0 01-5-3l-2.5-4a2 2 0 013-2.4L7 13"/></symbol>
<symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></symbol>
<symbol id="i-handshake" viewBox="0 0 24 24"><path d="M2 12l4-4 4 2 3-2 4 1 5 3-4 4-3-1-3 3-3-1-3-2z"/></symbol>
'''
def e(s): return html.escape(s, quote=True)

def build(name, title_ar, title_en, search, current, main, sheets, scripts, extra_css=None):
    h = HEAD
    h = re.sub(r'data-title-ar="[^"]*" data-title-en="[^"]*"', f'data-title-ar="{title_ar} · هي Shapes" data-title-en="{e(title_en)} · هي Shapes"', h, count=1)
    h = re.sub(r'<title>[^<]*</title>', f'<title>{title_ar} · هي Shapes</title>', h, count=1)
    h = re.sub(r'<meta name="claude:search" content="[^"]*">', f'<meta name="claude:search" content="{e(search)}">', h, count=1)
    h = h.replace('<link rel="stylesheet" href="css/community.css">', '<link rel="stylesheet" href="css/pages.css">\n<link rel="stylesheet" href="css/phase2.css">')
    h = h.replace('</svg>\n\n<header', EXTRA_SYMBOLS + '</svg>\n\n<header', 1)
    h = h.replace(' aria-current="page"', '')
    h = h.replace('<a href="index.html#events" data-en="Events">', '<a href="events.html" data-en="Events">')
    h = h.replace('<a href="#stories" data-soon="stories" data-en="Stories">', '<a href="stories.html" data-en="Stories">')
    h = h.replace('<a class="btn btn--sm" href="index.html#join" data-en="Join us">', '<a class="btn btn--sm" href="join.html" data-en="Join us">')
    h = h.replace('<a href="index.html#join" data-en="Join us">', '<a href="join.html" data-en="Join us">')
    if current == 'events': h = h.replace('<a href="events.html" data-en="Events">', '<a href="events.html" aria-current="page" data-en="Events">')
    elif current == 'stories': h = h.replace('<a href="stories.html" data-en="Stories">', '<a href="stories.html" aria-current="page" data-en="Stories">')
    t = TAIL
    t = t.replace('<a href="#opportunities" data-soon="opps" data-en="Opportunities">', '<a href="opportunities.html" data-en="Opportunities">')
    t = t.replace('<a href="#safe-space" data-soon="safe" data-en="Safe space">', '<a href="safe-space.html" data-en="Safe space">')
    if sheets: t = t.replace('<button class="ai-fab"', sheets + '\n<button class="ai-fab"', 1)
    t = t.replace('<script src="js/assistant.js"></script>', '<script src="js/assistant.js"></script>\n' + '\n'.join(f'<script src="js/{s}"></script>' for s in scripts))
    open(ROOT + name, 'w', encoding='utf-8').write(h + main + t)
    print('wrote', name)

def crumbs(items):
    out = ['<a href="index.html" data-en="Home">الرئيسية</a>']
    for i, it in enumerate(items):
        ar, en, href = it
        out.append('<span aria-hidden="true">/</span>')
        if href: out.append(f'<a href="{href}" data-en="{e(en)}">{ar}</a>')
        else: out.append(f'<span aria-current="page"{(" data-en=" + chr(34) + e(en) + chr(34)) if en else ""}{" id=" + chr(34) + ar[1:] + chr(34) if ar.startswith("#") else ""}>{"" if ar.startswith("#") else ar}</span>')
    return '<nav class="crumbs" aria-label="مسار الصفحة" data-en-aria-label="Breadcrumb">' + ''.join(out) + '</nav>'

def hero(tone, cr, h1_ar, h1_en, lead_ar, lead_en, photo, ctas='', points=()):
    pts = ''.join(f'<li><svg class="i"><use href="#{ic}"/></svg><span data-en="{e(en)}">{ar}</span></li>' for ic, ar, en in points)
    pts = f'<ul class="pg-points">{pts}</ul>' if pts else ''
    return f'''<section class="pg-hero pg-hero--{tone}" id="top" aria-labelledby="pg-h">
  <div class="wrap pg-hero-grid">
    <div class="pg-hero-txt">
      {crumbs(cr)}
      <h1 id="pg-h" data-en="{e(h1_en)}">{h1_ar}</h1>
      <p class="lead" data-en="{e(lead_en)}">{lead_ar}</p>
      {ctas}
      {pts}
    </div>
    <figure class="pg-photo" aria-hidden="true"><img src="assets/photos/{photo}" alt=""></figure>
  </div>
</section>
'''
def demo(ar, en):
    return f'<div class="pg-demo"><div class="wrap"><svg class="i"><use href="#i-info"/></svg><p data-en="{e(en)}">{ar}</p></div></div>\n'

# ============ EVENTS LIST ============
ev_main = '<main id="main">\n\n' + hero('violet', [('الفعاليات', 'Events', None)], 'الفعاليات', 'Events',
  'ورش ولقاءات أونلاين وفي طنطا، تتعلمي فيها وتتعرفي على بنات زيك. سجّلي حضورك من غير حساب.',
  'Workshops and meetups, online and in Tanta, to learn and meet girls like you. Register to attend without an account.',
  'cg-events.webp', '<a class="btn btn--lg" href="#list"><span data-en="See upcoming events">شوفي الفعاليات الجاية</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></a>',
  [('i-check', 'من غير حساب', 'No account needed'), ('i-check', 'اسمك ووسيلة تواصل بس', 'Just a name and a way to reach you'), ('i-check', 'تأكيد على طول', 'Instant confirmation')]) + \
  demo('الفعاليات المعروضة أمثلة للتصميم بس، ومش مواعيد أو أماكن حقيقية أو مؤكدة.', 'The events shown are design samples only, not real or confirmed dates or venues.') + '''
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

<section class="pg-sec pg-sec--soft" id="past" aria-labelledby="past-h">
  <div class="wrap">
    <h2 id="past-h" class="pg-h2" data-en="Past events">فعاليات فاتت</h2>
    <p class="pg-sub" data-en="Highlights and materials from earlier events.">ملخصات ومواد من الفعاليات اللي فاتت.</p>
    <div class="ev-grid" id="pList"></div>
  </div>
</section>

<section class="pg-sec">
  <div class="wrap pg-final">
    <div><h2 data-en="Want to help run an event?">حابة تساعدي في تنظيم فعالية؟</h2>
    <p data-en="Join as a volunteer and be part of the team behind هي events.">انضمي كمتطوعة وكوني جزء من الفريق اللي ورا فعاليات هي.</p></div>
    <a class="btn btn--lg" href="join.html?role=volunteer"><span data-en="Volunteer with us">تطوعي معانا</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></a>
  </div>
</section>
</main>'''

# ============ EVENT DETAILS ============
evd_main = '''<main id="main">
<div id="evMissing" class="pg-sec" hidden><div class="wrap pg-missing"><h1 data-en="Event not found">الفعالية دي مش موجودة</h1><a class="btn" href="events.html" data-en="Back to events">ارجعي للفعاليات</a></div></div>
<div id="evPage">
<section class="pg-hero pg-hero--violet evd-hero" aria-labelledby="evH">
  <div class="wrap">
    ''' + crumbs([('الفعاليات', 'Events', 'events.html'), ('#evCrumb', '', None)]) + '''
    <div class="evd-head">
      <div class="ev-date evd-date" id="evDate"></div>
      <div><span class="chip chip--cream" id="evType"></span><h1 id="evH"></h1><p class="lead" id="evSum"></p></div>
    </div>
  </div>
</section>
''' + demo('فعالية تجريبية للتصميم بس: التاريخ والمكان والتقديم مش حقيقيين.', 'Sample event for design only: the date, venue and hosts are not real.') + '''
<section class="pg-sec">
  <div class="wrap evd-grid">
    <div class="evd-main">
      <dl class="pg-facts evd-facts" id="evFacts"></dl>
      <section><h2 data-en="About this event">عن الفعالية</h2><p id="evAbout"></p></section>
      <section id="evAgendaW"><h2 data-en="Agenda">البرنامج</h2><ol class="evd-agenda" id="evAgenda"></ol></section>
      <section id="evForW"><h2 data-en="Who it's for">مناسبة لمين</h2><p id="evFor"></p></section>
      <section><h2 data-en="Hosted by">التقديم</h2><ul class="pg-list" id="evHosts"></ul></section>
      <section id="evRecapW" hidden><h2 data-en="Highlights">أبرز اللي حصل</h2><ul class="pg-list" id="evRecap"></ul><h2 data-en="Materials & photos" style="margin-top:var(--s-4)">المواد والصور</h2><p id="evRes" class="pg-sub"></p></section>
    </div>
    <aside class="evd-side" id="register" aria-labelledby="rg-h">
      <div class="rg-box">
        <div class="rg-top"><h2 id="rg-h" data-en="Register to attend">سجّلي حضورك</h2><span id="rgState" class="ev-state"></span></div>
        <div id="rgShut" hidden><p id="rgShutMsg"></p><a class="btn btn--ghost" href="events.html#list" data-en="See other events">شوفي فعاليات تانية</a></div>
        <div id="rgOpen">
          <form id="rgForm" novalidate>
            <p class="rg-ev" id="rgEvent"></p>
            <div class="field"><label for="rName" data-en="Name or nickname">الاسم أو اسم مستعار</label><input id="rName" name="name" autocomplete="nickname"></div>
            <div class="field"><label for="rContact" data-en="Mobile number or email">رقم الموبايل أو الإيميل</label><input id="rContact" name="contact" dir="ltr" autocomplete="email"><span class="hint" data-en="Used only for confirmation and reminders.">بنستخدمه للتأكيد والتذكير بس.</span></div>
            <fieldset class="field" id="rModeW"><legend data-en="How will you attend?">هتحضري إزاي؟</legend>
              <div class="seg seg--2"><label><input type="radio" name="mode" value="inperson" checked><span data-en="In person">حضوري</span></label><label><input type="radio" name="mode" value="online"><span data-en="Online">أونلاين</span></label></div></fieldset>
            <label class="check"><input type="checkbox" id="rConsent"><span data-en="I agree to be contacted about this event only.">موافقة إنكم تتواصلوا معايا بخصوص الفعالية دي بس.</span></label>
            <p class="err" id="rgErr" role="alert" hidden></p>
            <button class="btn btn--lg" type="submit" data-en="Register to attend">سجّلي حضورك</button>
            <p class="tiny" data-en="No account needed. Form fields are provisional until the team confirms them.">مش محتاجة حساب. حقول الفورم مبدئية لحد ما الفريق يأكدها.</p>
          </form>
          <div id="rgDone" class="pg-done" hidden tabindex="-1">
            <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
            <h3 data-en="You're registered!">تم تسجيل حضورك!</h3>
            <p><b id="rgSumName"></b> · <span id="rgSumContact" dir="ltr"></span></p>
            <p data-en="In the real version, your confirmation and details reach you on this contact.">في النسخة الحقيقية، التأكيد والتفاصيل هيوصلوكِ على وسيلة التواصل دي.</p>
            <p class="pg-demo-note" data-en="Demo: nothing was sent or saved.">نسخة تجريبية: مفيش بيانات اتبعتت أو اتسجلت.</p>
            <div class="pg-actions"><a class="btn btn--ghost" href="events.html" data-en="Back to events">ارجعي للفعاليات</a><button class="text-link" type="button" id="rgAgain" data-en="Register someone else">سجّلي حد تاني</button></div>
          </div>
        </div>
      </div>
    </aside>
  </div>
</section>
</div>
</main>'''

# ============ STORIES ============
st_main = '<main id="main">\n\n' + hero('coral', [('القصص', 'Stories', None)], 'القصص', 'Stories',
  'تجارب بنات وستات بيحكوها بنفسهم، عشان كل واحدة تعرف إنها مش لوحدها.',
  'Experiences told by girls and women themselves, so each of us knows she is not alone.',
  'j-circle.webp', '', [('i-check', 'بموافقة صريحة من صاحبة القصة', 'Published with explicit consent'), ('i-check', 'الاسم اللي اختارته أو «مجهولة»', 'Her chosen name or «Anonymous»'), ('i-check', 'من غير أي تفاصيل تكشفها', 'No identifying details')]) + \
  demo('القصص المعروضة أمثلة كتبناها للتصميم، ومش تجارب حقيقية لأشخاص.', 'The stories shown were written as design samples. They are not real people\'s experiences.') + '''
<section class="pg-sec" aria-labelledby="st-h">
  <div class="wrap">
    <h2 id="st-h" class="pg-h2" data-en="Stories">كل القصص</h2>
    <ul class="st-grid" id="stList"></ul>
  </div>
</section>
<section class="pg-sec pg-sec--soft" aria-labelledby="rules-h">
  <div class="wrap st-rules">
    <h2 id="rules-h" data-en="How we publish stories">إزاي بننشر القصص</h2>
    <ol class="st-rules-list">
      <li data-en="<b>Consent first.</b> No story is published without its owner's explicit consent."><b>الموافقة الأول.</b> مفيش قصة بتتنشر من غير موافقة صريحة من صاحبتها.</li>
      <li data-en="<b>Reviewed by the team.</b> Every story is reviewed and any identifying details are removed."><b>الفريق بيراجع.</b> كل قصة بتتراجع وبتتشال منها أي تفاصيل ممكن تكشف صاحبتها.</li>
      <li data-en="<b>You can withdraw it.</b> The owner can ask to remove her story at any time. The process is being confirmed by the team."><b>من حقك تسحبيها.</b> صاحبة القصة تقدر تطلب شيلها في أي وقت. طريقة الطلب بانتظار تأكيد الفريق.</li>
    </ol>
  </div>
</section>
</main>'''

std_main = '''<main id="main">
<div id="stMissing" class="pg-sec" hidden><div class="wrap pg-missing"><h1 data-en="Story not found">القصة دي مش موجودة</h1><a class="btn" href="stories.html" data-en="Back to stories">ارجعي للقصص</a></div></div>
<article id="stPage">
  <header class="std-head">
    <div class="wrap std-narrow">
      ''' + crumbs([('القصص', 'Stories', 'stories.html'), ('#stCrumb', '', None)]) + '''
      <span class="st-topic" id="stTopic"></span>
      <h1 id="stH"></h1>
      <p class="std-intro" id="stIntro"></p>
      <p class="st-by" id="stBy"></p>
    </div>
  </header>
  <div class="wrap std-narrow">
    <figure class="std-photo"><img id="stPhoto" src="" alt=""></figure>
    <p class="pg-demo-note" data-en="Sample story written for the design, not a real experience. In the real version, each story is published only with its owner's explicit consent.">قصة تجريبية مكتوبة للتصميم، ومش تجربة حقيقية. في النسخة الحقيقية، كل قصة بتتنشر بموافقة صريحة من صاحبتها بس.</p>
    <div class="std-text" id="stText"></div>
    <aside class="std-help"><p data-en="Did this story bring something up for you? You can talk in the safe space or get help now.">القصة دي فكّرتك بحاجة؟ تقدري تتكلمي في المساحة الآمنة، أو تطلبي مساعدة دلوقتي.</p>
      <div class="pg-actions"><a class="btn btn--sm" href="safe-space.html" data-en="Go to the safe space">روحي للمساحة الآمنة</a><button class="btn btn--sm btn--coral" type="button" data-open-help data-en="Get help">اطلبي مساعدة</button></div></aside>
  </div>
</article>
<section class="pg-sec pg-sec--soft" aria-labelledby="rel-h">
  <div class="wrap"><h2 id="rel-h" class="pg-h2" data-en="More stories">قصص تانية</h2><ul class="st-grid st-grid--3" id="stRel"></ul></div>
</section>
</main>'''

# ============ JOIN ============
ROLES = [
  ('member', 'i-heart', 'saffron', 'عضوة', 'Member', 'انضمي للمجتمع: فعاليات وفرص ومساحة تتعلمي فيها مع بنات زيك.', 'Join the community: events, opportunities and a space to learn with girls like you.', 'انضمي كعضوة', 'Join as a member'),
  ('mentor', 'i-star', 'teal', 'مرشدة', 'Mentor', 'شاركي خبرتك وساعدي بنات بيبدأوا طريقهم.', 'Share your experience and support girls who are starting out.', 'انضمي كمرشدة', 'Join as a mentor'),
  ('volunteer', 'i-hand', 'coral', 'متطوعة', 'Volunteer', 'ساعدي في الفعاليات والمحتوى والتنظيم، بالوقت اللي يناسبك.', 'Help with events, content and organising, in the time that suits you.', 'انضمي كمتطوعة', 'Join as a volunteer'),
  ('partner', 'i-handshake', 'violet', 'شريكة', 'Partner', 'للمؤسسات: استضيفي فعاليات، أو قدّمي فرص، أو ادعمي هي.', 'For organisations: host events, offer opportunities or support هي.', 'كوني شريكة', 'Become a partner'),
]
cards = ''.join(f'''<li><a class="jn-card" href="join.html?role={k}#form" style="--c:var(--{c})">
  <span class="jn-ic"><svg class="i"><use href="#{ic}"/></svg></span>
  <h3 data-en="{e(ten)}">{tar}</h3><p data-en="{e(den)}">{dar}</p>
  <span class="jn-cta"><span data-en="{e(cen)}">{car}</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></span></a></li>''' for k, ic, c, tar, ten, dar, den, car, cen in ROLES)

def F(kind, id_, ar, en, req=False, opts=None, hint=None, ph=None, ltr=False, mx=None):
    star = ' <span class="req" aria-hidden="true">*</span>' if req else ''
    opt = '' if req else ' <span class="opt" data-en="(optional)">(اختياري)</span>'
    lab = f'<span data-en="{e(en)}">{ar}</span>{star}{opt}'
    hid = f' aria-describedby="{id_}H"' if hint else ''
    hint_html = f'<span class="hint" id="{id_}H" data-en="{e(hint[1])}">{hint[0]}</span>' if hint else ''
    rq = ' data-req="1"' if req else ''
    if kind in ('text', 'email', 'tel', 'url', 'contact'):
        typ = {'contact': 'text'}.get(kind, kind)
        im = {'tel': ' inputmode="tel"', 'email': ' inputmode="email"', 'contact': ' inputmode="email"'}.get(kind, '')
        php = f' placeholder="{ph[0]}" data-en-placeholder="{e(ph[1])}"' if ph else ''
        d = ' dir="ltr"' if ltr or kind in ('email', 'tel', 'url', 'contact') else ''
        m = f' maxlength="{mx}"' if mx else ''
        return f'<div class="field"><label for="{id_}">{lab}</label><input id="{id_}" name="{id_}" type="{typ}" data-kind="{kind}"{rq}{im}{php}{d}{m}{hid} autocomplete="off">{hint_html}<p class="err" id="{id_}E" hidden></p></div>'
    if kind == 'textarea':
        return f'<div class="field"><label for="{id_}">{lab}</label><textarea id="{id_}" name="{id_}" rows="3" maxlength="{mx or 500}"{rq}{hid}></textarea>{hint_html}<p class="err" id="{id_}E" hidden></p></div>'
    if kind == 'select':
        o = '<option value="" data-en="Choose">اختاري</option>' + ''.join(f'<option value="{v}" data-en="{e(oe)}">{oa}</option>' for v, oa, oe in opts)
        return f'<div class="field"><label for="{id_}">{lab}</label><select id="{id_}" name="{id_}"{rq}>{o}</select><p class="err" id="{id_}E" hidden></p></div>'
    if kind in ('checks', 'radios'):
        t = 'checkbox' if kind == 'checks' else 'radio'
        o = ''.join(f'<label class="jn-opt"><input type="{t}" name="{id_}" value="{v}"><span data-en="{e(oe)}">{oa}</span></label>' for v, oa, oe in opts)
        return f'<fieldset class="field" id="{id_}"{rq} data-kind="{kind}"><legend>{lab}</legend><div class="jn-opts">{o}</div><p class="err" id="{id_}E" hidden></p></fieldset>'

INT = [('safety', 'الأمان الرقمي', 'Digital safety'), ('rights', 'الحقوق', 'Rights'), ('opps', 'الفرص', 'Opportunities'), ('events', 'الفعاليات', 'Events'), ('safe', 'المساحة الآمنة', 'Safe space')]
TIME = [('m1', 'ساعة أو اتنين في الشهر', '1–2 hours a month'), ('w1', 'ساعة أو اتنين في الأسبوع', '1–2 hours a week'), ('more', 'أكتر من كده', 'More than that')]
FORMS = {
 'member': [F('text', 'mName', 'اسمك أو اسم مستعار', 'Your name or a nickname', True, mx=40), F('contact', 'mContact', 'إيميل أو رقم موبايل', 'Email or mobile number', True, hint=('عشان نبعتلك تأكيد الانضمام بس.', 'Only to send your joining confirmation.')),
            F('checks', 'mInt', 'مهتمة بإيه؟', 'What are you interested in?', opts=INT), F('textarea', 'mAbout', 'حابة تقولي حاجة عن نفسك؟', 'Anything you\'d like to tell us?', mx=400)],
 'mentor': [F('text', 'tName', 'الاسم', 'Name', True, mx=60), F('email', 'tEmail', 'الإيميل', 'Email', True), F('tel', 'tPhone', 'رقم الموبايل', 'Mobile number'),
            F('text', 'tField', 'مجال خبرتك', 'Your field of expertise', ph=('مثلًا: تسويق، برمجة، قانون', 'e.g. marketing, software, law'), mx=80),
            F('select', 'tYears', 'سنين الخبرة', 'Years of experience', opts=[('lt3', 'أقل من ٣', 'Under 3'), ('3to7', 'من ٣ لـ ٧', '3 to 7'), ('gt7', 'أكتر من ٧', 'Over 7')]),
            F('url', 'tLink', 'رابط لينكدإن أو بروفايل مهني', 'LinkedIn or professional profile link', ph=('https://', 'https://')),
            F('select', 'tTime', 'الوقت اللي تقدري تديه', 'Time you can give', opts=TIME), F('textarea', 'tWhy', 'ليه حابة تكوني مرشدة؟', 'Why would you like to mentor?', mx=500)],
 'volunteer': [F('text', 'vName', 'الاسم أو اسم مستعار', 'Name or nickname', True, mx=40), F('contact', 'vContact', 'إيميل أو رقم موبايل', 'Email or mobile number', True),
            F('checks', 'vAreas', 'حابة تساعدي في إيه؟', 'What would you like to help with?', opts=[('events', 'تنظيم الفعاليات', 'Running events'), ('content', 'المحتوى والتصميم', 'Content & design'), ('social', 'السوشيال ميديا', 'Social media'), ('translate', 'الترجمة', 'Translation'), ('tech', 'الدعم التقني', 'Tech support')]),
            F('radios', 'vMode', 'تطوعي إزاي؟', 'How would you volunteer?', opts=[('online', 'أونلاين', 'Online'), ('tanta', 'حضوري في طنطا', 'In person in Tanta'), ('both', 'الاتنين', 'Both')]),
            F('select', 'vTime', 'الوقت المتاح', 'Time available', opts=TIME)],
 'partner': [F('text', 'pOrg', 'اسم المؤسسة', 'Organisation name', True, mx=80),
            F('select', 'pType', 'نوع المؤسسة', 'Organisation type', opts=[('company', 'شركة', 'Company'), ('ngo', 'منظمة مجتمع مدني', 'Civil society organisation'), ('edu', 'جهة تعليمية', 'Educational institution'), ('gov', 'جهة حكومية', 'Government body'), ('other', 'أخرى', 'Other')]),
            F('text', 'pName', 'اسم المسؤولة أو المسؤول', 'Contact person', True, mx=60), F('email', 'pEmail', 'إيميل التواصل', 'Contact email', True), F('tel', 'pPhone', 'رقم الموبايل', 'Mobile number'),
            F('checks', 'pKind', 'نوع الشراكة', 'Type of partnership', opts=[('host', 'استضافة فعاليات', 'Hosting events'), ('opps', 'فرص شغل وتدريب', 'Jobs & training'), ('sponsor', 'رعاية', 'Sponsorship'), ('expertise', 'دعم بالخبرة', 'Expertise'), ('other', 'حاجة تانية', 'Something else')]),
            F('textarea', 'pMsg', 'رسالة قصيرة', 'Short message', mx=600)],
}
NEXT = {
 'member': ('هيوصلك تأكيد الانضمام على وسيلة التواصل اللي كتبتيها، ومعاه إزاي تبدئي.', 'You will receive a joining confirmation on the contact you entered, with how to get started.'),
 'mentor': ('الفريق هيراجع طلبك ويتواصل معاكِ بالإيميل عشان نتعرف أكتر.', 'The team will review your application and email you to get to know you better.'),
 'volunteer': ('الفريق هيراجع طلبك ويتواصل معاكِ لما يكون فيه دور مناسب.', 'The team will review your application and contact you when a suitable role comes up.'),
 'partner': ('الفريق هيراجع الطلب ويتواصل مع المسؤول عشان نرتب مكالمة تعارف.', 'The team will review the request and contact the person named to arrange an intro call.'),
}
forms = ''
for k, ic, c, tar, ten, dar, den, car, cen in ROLES:
    forms += f'''<form class="jn-form" id="f-{k}" data-role="{k}" novalidate hidden>
      {''.join(FORMS[k])}
      <div class="jn-consent"><label class="check"><input type="checkbox" name="consent" data-consent><span data-en="I agree that هي uses these details only to review my application and contact me about it. They are never shared or sold.">موافقة إن هي تستخدم البيانات دي بس عشان تراجع طلبي وتتواصل معايا بخصوصه. مش هتتشارك ولا هتتباع.</span></label><p class="err" data-consent-err hidden></p></div>
      <p class="pg-demo-note" data-en="Fields are provisional until the product team confirms them. Only fields marked * are required.">الحقول مبدئية لحد ما فريق المنتج يأكدها. الحقول اللي عليها * بس إجبارية.</p>
      <button class="btn btn--lg" type="submit"><span data-en="Send application">ابعتي الطلب</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></button>
    </form>
    <div class="jn-done pg-done" id="d-{k}" hidden tabindex="-1">
      <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
      <h3 data-en="Application received">طلبك وصل</h3>
      <div class="jn-next"><h4 data-en="What happens next">إيه اللي هيحصل بعد كده</h4><p data-en="{e(NEXT[k][1])}">{NEXT[k][0]}</p><p class="tiny" data-en="Review time: to be confirmed by the team.">مدة المراجعة: بانتظار تأكيد الفريق.</p></div>
      <p class="pg-demo-note" data-en="Demo: nothing was sent or saved.">نسخة تجريبية: مفيش بيانات اتبعتت أو اتسجلت.</p>
      <div class="pg-actions"><a class="btn btn--ghost" href="index.html" data-en="Back to home">ارجعي للرئيسية</a><a class="btn btn--ghost" href="join.html" data-en="See other paths">شوفي المسارات التانية</a></div>
    </div>
'''
role_meta = ''.join(f'<span data-role-name="{k}" hidden><span data-en="{e(ten)}">{tar}</span></span>' for k, ic, c, tar, ten, *_ in ROLES)
jn_main = '<main id="main">\n\n' + hero('saffron', [('انضمي إلينا', 'Join us', None)], 'انضمي إلينا', 'Join us',
  'هي بتكبر بكل واحدة بتشارك. اختاري الطريقة اللي تناسبك: عضوة، مرشدة، متطوعة، أو مؤسسة شريكة.',
  'هي grows with everyone who takes part. Choose what suits you: member, mentor, volunteer or partner organisation.',
  'j-huddle.webp', '<a class="btn btn--lg" href="#paths"><span data-en="Choose your path">اختاري طريقك</span> <svg class="i i-dir"><use href="#i-arrow"/></svg></a>',
  [('i-check', 'من غير حساب', 'No account needed'), ('i-check', 'فورم قصير', 'A short form'), ('i-check', 'بياناتك للطلب بس', 'Your details are used only for this')]) + f'''
<section class="pg-sec" id="paths" aria-labelledby="paths-h">
  <div class="wrap">
    <h2 id="paths-h" class="pg-h2" data-en="How would you like to take part?">حابة تشاركي إزاي؟</h2>
    <ul class="jn-grid">{cards}</ul>
  </div>
</section>
<section class="pg-sec pg-sec--soft" id="form" aria-labelledby="form-h" hidden>
  <div class="wrap jn-wrap">
    <div class="jn-bar">
      <div><span class="pg-flabel" data-en="Your path">مسارك</span><h2 id="form-h" class="jn-role">{role_meta}</h2></div>
      <a class="text-link" href="join.html#paths" data-en="Change path">غيّري المسار</a>
    </div>
    <ol class="jn-steps" aria-label="الخطوات" data-en-aria-label="Steps"><li class="done" data-en="Choose path">اختاري المسار</li><li class="cur" id="stepForm" data-en="Fill in the form">املي الفورم</li><li id="stepDone" data-en="Confirmation">التأكيد</li></ol>
    {forms}
  </div>
</section>
</main>'''

# ============ AUTH ============
def auth_shell(inner):
    return f'''<main id="main" class="au-main">
<section class="au-sec"><div class="wrap au-wrap">
  <div class="au-card">{inner}</div>
  <aside class="au-side" aria-hidden="true"><figure class="pg-photo"><img src="assets/photos/hero-laugh.webp" alt=""></figure></aside>
</div></section>
</main>'''
AUTH_NOTE = '<p class="pg-demo-note au-demo" data-en="Demo sign-in: no real accounts system is connected yet. Details stay in this browser only and are not stored securely. Don\'t use a real password.">دخول تجريبي: لسه مفيش نظام حسابات حقيقي متوصل. البيانات بتفضل في المتصفح ده بس ومش متخزنة بأمان. ماتستخدميش كلمة سر حقيقية.</p>'
def pw(id_, ar, en, auto='current-password'):
    return f'''<div class="field"><label for="{id_}" data-en="{e(en)}">{ar}</label><div class="au-pw"><input id="{id_}" type="password" autocomplete="{auto}" dir="ltr"><button type="button" class="au-eye" data-eye="{id_}" aria-label="إظهار كلمة السر" data-en-aria-label="Show password" aria-pressed="false"><svg class="i"><use href="#i-eye"/></svg></button></div><p class="err" id="{id_}E" hidden></p></div>'''

login_inner = '''<h1 data-en="Welcome back">أهلًا بيكِ تاني</h1>
  <p class="au-sub" id="auNext" data-en="Log in to save opportunities. Everything else on هي works without an account.">ادخلي عشان تحفظي الفرص. كل حاجة تانية في هي شغالة من غير حساب.</p>
  ''' + AUTH_NOTE + '''
  <p class="au-alert" id="auAlert" role="alert" hidden></p>
  <form id="loginForm" class="au-form" novalidate>
    <div class="field"><label for="lId" data-en="Email or nickname">الإيميل أو الاسم المستعار</label><input id="lId" autocomplete="username" dir="auto"><p class="err" id="lIdE" hidden></p></div>
    ''' + pw('lPw', 'كلمة السر', 'Password') + '''
    <a class="au-forgot" href="forgot.html" data-en="Forgot password?">نسيتي كلمة السر؟</a>
    <button class="btn btn--lg au-submit" type="submit" data-en="Log in">ادخلي</button>
  </form>
  <p class="au-alt"><span data-en="New to هي?">أول مرة في هي؟</span> <a href="signup.html" id="toSignup" data-en="Create an account">اعملي حساب</a></p>
  <p class="tiny au-team" data-en="This is the visitors' login. The team has a separate dashboard login.">ده دخول الزائرات. فريق العمل ليه دخول منفصل.</p>'''

signup_inner = '''<div id="suStep">
  <h1 data-en="Create your account">اعملي حسابك</h1>
  <p class="au-sub" data-en="Optional: you only need it to save opportunities. Use a nickname, not your real name.">اختياري: محتاجاه بس عشان تحفظي الفرص. استخدمي اسم مستعار، مش اسمك الحقيقي.</p>
  ''' + AUTH_NOTE + '''
  <p class="au-alert" id="auAlert" role="alert" hidden></p>
  <form id="signupForm" class="au-form" novalidate>
    <div class="field"><label for="sNick" data-en="Nickname">الاسم المستعار</label><input id="sNick" maxlength="24" autocomplete="nickname"><span class="hint" data-en="This is how you appear on هي.">ده الاسم اللي هيظهر بيه في هي.</span><p class="err" id="sNickE" hidden></p></div>
    <div class="field"><label for="sEmail" data-en="Email">الإيميل</label><input id="sEmail" type="email" inputmode="email" autocomplete="email" dir="ltr"><span class="hint" data-en="For logging in and recovering your account.">للدخول واسترجاع الحساب.</span><p class="err" id="sEmailE" hidden></p></div>
    ''' + pw('sPw', 'كلمة السر', 'Password', 'new-password') + '''
    <ul class="au-rules" id="pwRules"><li data-r="len" data-en="At least 8 characters">٨ حروف على الأقل</li><li data-r="mix" data-en="Letters and numbers">حروف وأرقام</li></ul>
    ''' + pw('sPw2', 'أكدي كلمة السر', 'Confirm password', 'new-password') + '''
    <button class="btn btn--lg au-submit" type="submit" data-en="Create account">اعملي الحساب</button>
  </form>
  <p class="au-alt"><span data-en="Already have an account?">عندك حساب؟</span> <a href="login.html" id="toLogin" data-en="Log in">ادخلي</a></p>
  <p class="tiny" data-en="Sign-up fields are provisional until the team confirms them.">حقول التسجيل مبدئية لحد ما الفريق يأكدها.</p>
</div>
<div id="suDone" class="pg-done" hidden tabindex="-1">
  <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
  <h1 data-en="Your account is ready">حسابك جاهز</h1>
  <p id="suHello"></p>
  <a class="btn btn--lg" id="suGo" href="account.html" data-en="Continue">كمّلي</a>
</div>'''

forgot_inner = '''<div id="fgReq">
  <h1 data-en="Forgot your password?">نسيتي كلمة السر؟</h1>
  <p class="au-sub" data-en="Enter your email or nickname and we'll send you reset instructions.">اكتبي الإيميل أو الاسم المستعار، وهنبعتلك خطوات تغيير كلمة السر.</p>
  ''' + AUTH_NOTE + '''
  <form id="fgForm" class="au-form" novalidate>
    <div class="field"><label for="fId" data-en="Email or nickname">الإيميل أو الاسم المستعار</label><input id="fId" autocomplete="username" dir="auto"><p class="err" id="fIdE" hidden></p></div>
    <button class="btn btn--lg au-submit" type="submit" data-en="Send instructions">ابعتي الخطوات</button>
  </form>
  <p class="au-alt"><a href="login.html" data-en="Back to log in">ارجعي للدخول</a></p>
  <p class="tiny" data-en="The recovery method is provisional until the team confirms it.">طريقة الاسترجاع مبدئية لحد ما الفريق يأكدها.</p>
</div>
<div id="fgSent" class="pg-done" hidden tabindex="-1">
  <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-send"/></svg></span>
  <h1 data-en="Check your inbox">شوفي الإيميل بتاعك</h1>
  <p data-en="If an account exists for these details, reset instructions are on their way.">لو فيه حساب بالبيانات دي، خطوات تغيير كلمة السر في الطريق ليكِ.</p>
  <p class="pg-demo-note" data-en="Demo: no email is sent. Use the button below to continue the flow.">نسخة تجريبية: مفيش إيميل بيتبعت. كمّلي من الزرار ده.</p>
  <button class="btn btn--lg" type="button" id="fgOpen" data-en="Open the reset link (demo)">افتحي رابط التغيير (تجريبي)</button>
</div>
<div id="fgReset" hidden>
  <h1 data-en="Set a new password">اختاري كلمة سر جديدة</h1>
  <form id="rsForm" class="au-form" novalidate>
    ''' + pw('rPw', 'كلمة السر الجديدة', 'New password', 'new-password') + pw('rPw2', 'أكدي كلمة السر', 'Confirm password', 'new-password') + '''
    <button class="btn btn--lg au-submit" type="submit" data-en="Save password">احفظي كلمة السر</button>
  </form>
</div>
<div id="fgDone" class="pg-done" hidden tabindex="-1">
  <span class="done-ic" aria-hidden="true"><svg class="i"><use href="#i-check"/></svg></span>
  <h1 data-en="Password changed">كلمة السر اتغيرت</h1>
  <p data-en="You can now log in with your new password.">تقدري تدخلي دلوقتي بكلمة السر الجديدة.</p>
  <a class="btn btn--lg" href="login.html" data-en="Back to log in">ارجعي للدخول</a>
</div>'''

# ============ ACCOUNT ============
acc_main = '''<main id="main">
<div class="acc-loading" id="accLoading" role="status"><span class="spinner" aria-hidden="true"></span><span data-en="Loading your account…">بنحمّل حسابك…</span></div>
<section class="pg-sec acc" id="acc" hidden>
  <div class="wrap">
    ''' + crumbs([('حسابي', 'My account', None)]) + '''
    <div class="acc-head"><span class="acc-av" id="accAv" aria-hidden="true"></span><div><h1 id="accHello"></h1><p class="pg-sub" data-en="Your هي account. Only you can see this page.">حسابك في هي. الصفحة دي محدش يشوفها غيرك.</p></div></div>
    <p class="pg-demo-note" data-en="Demo account: stored only in this browser, not on a server.">حساب تجريبي: متخزن في المتصفح ده بس، مش على سيرفر.</p>
    <div class="acc-grid">
      <nav class="acc-nav" aria-label="أقسام الحساب" data-en-aria-label="Account sections">
        <a href="#overview" data-tab="overview"><svg class="i"><use href="#i-home"/></svg><span data-en="Overview">نظرة عامة</span></a>
        <a href="#profile" data-tab="profile"><svg class="i"><use href="#i-user"/></svg><span data-en="Profile">الملف الشخصي</span></a>
        <a href="#settings" data-tab="settings"><svg class="i"><use href="#i-gear"/></svg><span data-en="Settings">الإعدادات</span></a>
        <button type="button" class="acc-out" id="accOut"><svg class="i"><use href="#i-exit"/></svg><span data-en="Log out">خروج</span></button>
      </nav>
      <div class="acc-panels">
        <section class="acc-panel" id="p-overview" aria-labelledby="ov-h">
          <h2 id="ov-h" data-en="Overview">نظرة عامة</h2>
          <dl class="pg-facts" id="accSummary"></dl>
          <div class="acc-block">
            <div class="acc-bh"><h3 data-en="Saved opportunities">الفرص المحفوظة</h3><a class="text-link" href="opportunities.html" data-en="Browse opportunities">تصفحي الفرص</a></div>
            <ul class="acc-saved" id="accSaved"></ul>
            <div class="acc-empty" id="accEmpty"><svg class="i"><use href="#i-bookmark"/></svg><p data-en="Nothing saved yet. Tap the bookmark on any opportunity to keep it here.">لسه مفيش حاجة محفوظة. دوسي على علامة الحفظ في أي فرصة عشان تلاقيها هنا.</p><a class="btn btn--sm" href="opportunities.html" data-en="Find an opportunity">دوري على فرصة</a></div>
          </div>
          <div class="acc-block">
            <h3 data-en="Explore هي">اكتشفي هي</h3>
            <ul class="acc-links">
              <li><a href="events.html"><svg class="i"><use href="#i-cal"/></svg><span data-en="Upcoming events">الفعاليات الجاية</span></a></li>
              <li><a href="stories.html"><svg class="i"><use href="#i-book"/></svg><span data-en="Stories">القصص</span></a></li>
              <li><a href="safe-space.html"><svg class="i"><use href="#i-chat"/></svg><span data-en="Safe space">المساحة الآمنة</span></a></li>
              <li><a href="labs.html"><svg class="i"><use href="#i-shield"/></svg><span data-en="Digital safety labs">معامل الأمان الرقمي</span></a></li>
            </ul>
          </div>
        </section>
        <section class="acc-panel" id="p-profile" aria-labelledby="pr-h" hidden>
          <h2 id="pr-h" data-en="Profile">الملف الشخصي</h2>
          <form id="prForm" class="acc-form" novalidate>
            <div class="field"><label for="pNick" data-en="Nickname">الاسم المستعار</label><input id="pNick" maxlength="24" autocomplete="nickname"><p class="err" id="pNickE" hidden></p></div>
            <div class="field"><label for="pEmail" data-en="Email">الإيميل</label><input id="pEmail" type="email" dir="ltr" autocomplete="email"><p class="err" id="pEmailE" hidden></p></div>
            <div class="acc-row"><button class="btn" type="submit" data-en="Save changes">احفظي التغييرات</button><p class="acc-ok" id="prOk" role="status"></p></div>
          </form>
          <h3 class="acc-h3" data-en="Change password">تغيير كلمة السر</h3>
          <form id="pwForm" class="acc-form" novalidate>
            ''' + pw('cPw', 'كلمة السر الحالية', 'Current password') + pw('nPw', 'كلمة السر الجديدة', 'New password', 'new-password') + pw('nPw2', 'أكدي كلمة السر الجديدة', 'Confirm new password', 'new-password') + '''
            <div class="acc-row"><button class="btn" type="submit" data-en="Update password">غيّري كلمة السر</button><p class="acc-ok" id="pwOk" role="status"></p></div>
          </form>
        </section>
        <section class="acc-panel" id="p-settings" aria-labelledby="se-h" hidden>
          <h2 id="se-h" data-en="Settings">الإعدادات</h2>
          <fieldset class="field acc-set"><legend data-en="Language">اللغة</legend>
            <div class="seg seg--2"><label><input type="radio" name="lang" value="ar"><span>العربية</span></label><label><input type="radio" name="lang" value="en"><span>English</span></label></div></fieldset>
          <div class="acc-set">
            <h3 data-en="Privacy">الخصوصية</h3>
            <ul class="pg-list">
              <li data-en="Your nickname is the only name shown on هي.">اسمك المستعار هو الاسم الوحيد اللي بيظهر في هي.</li>
              <li data-en="Your lab and help-page activity is never stored, logged in or not.">نشاطك في المعامل وصفحة المساعدة عمره ما بيتسجل، سواء داخلة أو لأ.</li>
              <li data-en="You can still post in the safe space anonymously.">تقدري تكتبي في المساحة الآمنة من غير اسم برضه.</li>
            </ul>
          </div>
          <div class="acc-set acc-danger">
            <h3 data-en="Delete demo account">امسحي الحساب التجريبي</h3>
            <p data-en="Removes this demo account from this browser. The real deletion process is pending team confirmation.">بيمسح الحساب التجريبي من المتصفح ده. طريقة الحذف الحقيقية بانتظار تأكيد الفريق.</p>
            <button class="btn btn--ghost" type="button" id="accDel" data-en="Delete account">امسحي الحساب</button>
            <div id="accDelConfirm" hidden class="acc-confirm"><p data-en="Are you sure? This can't be undone.">متأكدة؟ مش هينفع ترجعيه.</p><div class="pg-actions"><button class="btn btn--coral" type="button" id="accDelYes" data-en="Yes, delete">أيوه، امسحي</button><button class="btn btn--ghost" type="button" id="accDelNo" data-en="Cancel">لأ، الغي</button></div></div>
          </div>
          <button class="btn btn--plum" type="button" id="accOut2"><svg class="i"><use href="#i-exit"/></svg><span data-en="Log out">خروج</span></button>
        </section>
      </div>
    </div>
  </div>
</section>
</main>'''

build('events.html', 'الفعاليات', 'Events', 'Arabic-first events page: hero, upcoming events with filters for type, date and format, registration states, past events archive with recaps, and a volunteer CTA.', 'events', ev_main, '', ['events-data.js', 'events.js'])
build('event.html', 'تفاصيل الفعالية', 'Event details', 'Event details page: date, time, duration, place, format, agenda, hosts, audience, recap for past events, and guest registration with open, full and closed states plus confirmation.', 'events', evd_main, '', ['events-data.js', 'event.js'])
build('stories.html', 'القصص', 'Stories', 'Independent stories page: hero, editorial story cards with approved name or Anonymous, and the consent, review and withdrawal rules. Demo stories are clearly labelled.', 'stories', st_main, '', ['stories.js'])
build('story.html', 'قصة', 'Story', 'Story reading page with comfortable typography, consent note, help links and related stories.', 'stories', std_main, '', ['stories.js'])
build('join.html', 'انضمي إلينا', 'Join us', 'Join us page with four paths (member, mentor, volunteer, partner), role-specific short forms with validation, consent and a confirmation with next steps.', 'join', jn_main, '', ['join.js'])
build('login.html', 'الدخول', 'Log in', 'Demo login: email or nickname and password, show/hide, invalid state, forgot link, returns to the intended action.', 'auth', auth_shell(login_inner), '', ['auth.js'])
build('signup.html', 'إنشاء حساب', 'Create account', 'Demo sign up: nickname, email, password and confirmation with validation and success state.', 'auth', auth_shell(signup_inner), '', ['auth.js'])
build('forgot.html', 'استرجاع كلمة السر', 'Password recovery', 'Demo password recovery: request, sent confirmation, reset and done.', 'auth', auth_shell(forgot_inner), '', ['auth.js'])
build('account.html', 'حسابي', 'My account', 'Logged-in demo account: overview with saved opportunities and empty state, profile edit, change password, language and privacy settings, logout.', 'account', acc_main, '', ['account.js'])
