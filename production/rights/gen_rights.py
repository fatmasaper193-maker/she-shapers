import re, html
D = '/home/user/he-site/'
e = lambda s: html.escape(s, quote=True)
def T(ar, en, tag='span', cls='', extra=''):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c}{extra} data-en="{e(en)}">{ar}</{tag}>'
def svg(d, cls='i'): return f'<svg class="{cls}" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
EXT = '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>'
PHONE = '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'
LIVE = 'https://she-shapes.globalshapershubs.world/rights/'

IC = {
 'street': '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><path d="M12 7v4M12 13.5v.2"/>',
 'phone': '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 11.5h3v3.5h-3zM11 11.5V10a1 1 0 012 0v1.5"/>',
 'home': '<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M12 17s-2.6-1.6-2.6-3.3a1.4 1.4 0 012.6-.7 1.4 1.4 0 012.6.7c0 1.7-2.6 3.3-2.6 3.3z"/>',
 'hand': '<path d="M8 13V5.5a1.5 1.5 0 013 0V11M11 11V4.5a1.5 1.5 0 013 0V11M14 11V6a1.5 1.5 0 013 0v7c0 4.4-2.6 8-7 8-2.6 0-4.3-1.4-5.6-3.5L3 14.6a1.5 1.5 0 012.5-1.6L8 15.5"/>',
 'girl': '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><circle cx="12" cy="10" r="2.3"/><path d="M8.5 16.5c.7-1.8 2-2.8 3.5-2.8s2.8 1 3.5 2.8"/>',
 'work': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"/>',
 'split': '<circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/><path d="M12 5v2M12 17v2"/>',
 'family': '<circle cx="8" cy="7" r="2.5"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 20c.4-3.6 2.2-6 4.5-6s4.1 2.4 4.5 6M13 20c.3-2.7 1.6-4.6 3.5-4.6s3.2 1.9 3.5 4.6"/>',
 'scroll': '<path d="M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7"/><path d="M7 3a2 2 0 00-2 2v2h4V5a2 2 0 00-2-2zM9 10h6M9 13h6M9 16h4"/>',
 'rings': '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10.5 4.5L12 3l1.5 1.5L12 6z"/>',
 'scale': '<path d="M12 4v16M7 20h10M5 7h14M7 7l-3 6a3 3 0 006 0zM17 7l-3 6a3 3 0 006 0z"/>',
 'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 'wa': '<path d="M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4-1.1z"/><path d="M9 9.5c0 2.8 2.2 5 5 5l1-1.3-1.8-1-.9.7a3.4 3.4 0 01-1.7-1.7l.7-.9-1-1.8z"/>',
 'user': '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.6-3.8 3.4-6 7-6s6.4 2.2 7 6"/>',
 'check': '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
}

SIT = [
 ('safe', ('أمانك وجسمك', 'Your safety and body'), 'coral', [
   ('harassment', 'street', ('التحرش', 'Harassment'), ('في الشارع، المواصلات، الشغل أو أونلاين.', 'On the street, on transport, at work or online.')),
   ('online-blackmail', 'phone', ('الابتزاز أونلاين وانتهاك الخصوصية', 'Online blackmail and privacy violations'), ('لو حد بيهددك أو بينتهك خصوصيتك على النت.', 'If someone threatens you or violates your privacy online.')),
   ('violence-at-home', 'home', ('العنف في البيت', 'Domestic violence'), ('لو بتتعرضي لأذى جوه البيت.', 'If you are being harmed at home.')),
   ('sexual-assault', 'hand', ('الاعتداء الجنسي', 'Sexual assault'), ('حقوقك وتعملي إيه بعد الاعتداء.', 'Your rights and what to do after an assault.')),
   ('fgm', 'girl', ('ختان الإناث', 'Female genital mutilation (FGM)'), ('ليكِ، أو لبنت تعرفيها ومعرّضة للخطر.', 'For you, or for a girl you know who is at risk.')),
 ]),
 ('life', ('شغلك وأسرتك', 'Your work and family'), 'teal', [
   ('work', 'work', ('حقوقك في الشغل', 'Workplace rights'), ('إجازة الوضع، الرضاعة، الأجر، التحرش والشكاوى.', 'Maternity leave, breastfeeding, pay, harassment and complaints.')),
   ('divorce', 'split', ('الطلاق والخلع', 'Divorce and khul\''), ('إنهاء الجواز بمبادرة منك.', 'Ending a marriage at your own initiative.')),
   ('custody-and-maintenance', 'family', ('الحضانة والنفقة', 'Custody and maintenance'), ('نفقة الأولاد، السكن، ولو الأب مابيدفعش.', "Child support, housing, and what to do if the father doesn't pay.")),
   ('inheritance', 'scroll', ('الميراث', 'Inheritance'), ('نصيبك في الميراث وإزاي تطالبي بيه.', 'Your share of an inheritance and how to claim it.')),
   ('marriage', 'rings', ('الجواز: السن والعقد', 'Marriage: age and contract'), ('أقل سن للجواز، وعقد الجواز.', 'The minimum marriage age and the marriage contract.')),
 ]),
]

def sit_group(key, h, ac, items):
    cards = ''
    for slug, ic, t, d in items:
        cards += f'''
        <li><a class="rt-sit" href="{LIVE}{slug}" target="_blank" rel="noopener">
          <span class="rt-sit-ico">{svg(IC[ic])}</span>
          <span class="rt-sit-txt">{T(e(t[0]), t[1], 'b')}{T(e(d[0]), d[1], 'span')}</span>
          <span class="rt-sit-go">{svg(EXT)}</span><span class="sr-only" data-en="(opens on the current هي site)">(بتفتح على موقع هي الحالي)</span>
        </a></li>'''
    return f'''
      <div class="rt-sgroup" style="--ac:var(--{ac})">
        <h3>{T(e(h[0]), h[1])}</h3>
        <ul class="rt-sits">{cards}
        </ul>
      </div>'''

def vs(ok):
    return '<span class="vs vs--ok" data-en="Team to confirm">الفريق يأكده</span>' if ok else '<span class="vs vs--tbv" data-en="To be verified">بانتظار التحقق</span>'


SRCI = '<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8.5 12h7M8.5 15h7M8.5 18h4"/>'
SRC_LIST = [
 ('https://ar.wikisource.org/wiki/%D8%AF%D8%B3%D8%AA%D9%88%D8%B1_%D8%AC%D9%85%D9%87%D9%88%D8%B1%D9%8A%D8%A9_%D9%85%D8%B5%D8%B1_%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9_(2014)', ('ويكي مصدر', 'Wikisource'), ('دستور جمهورية مصر العربية ٢٠١٤، المادتين ١١ و٥٣', 'Constitution of the Arab Republic of Egypt (2014), Articles 11 and 53'), ('حقوق أساسية', 'Basic rights')),
 ('https://www.cairomubasher.com/262764', ('القاهرة مباشر', 'Cairo Mubasher'), ('مشروع قانون الأحوال الشخصية الجديد', 'The new personal status law bill'), ('قوانين بتتغير', 'Changing laws')),
 ('https://www.elnabaa.net/1195999', ('النبأ', 'El Nabaa'), ('تأجيل تطبيق قانون الإجراءات الجنائية لأكتوبر ٢٠٢٧', 'Criminal Procedure Law postponed to October 2027'), ('قوانين بتتغير', 'Changing laws')),
 ('https://she-shapes.globalshapershubs.world/rights', ('موقع هي الحالي', 'Current هي site'), ('صفحة الحقوق الحالية: الأرقام والمواضيع', 'Current rights page: contacts and topics'), ('تروحي فين', 'Where to go')),
]
SRCS = ''.join(f"""
        <li><a href="{u}" target="_blank" rel="noopener">
          <span class="rt-src-n" aria-hidden="true">{'١٢٣٤'[i]}</span>
          <span class="rt-src-txt"><small><span data-en="{e(pub[1])}">{e(pub[0])}</span><span class="rt-src-sec" data-en=" · for: {e(sec[1])}"> · لقسم «{e(sec[0])}»</span></small><b data-en="{e(t[1])}">{e(t[0])}</b></span>
          <span class="rt-src-open"><span data-en="Open">افتحي</span>{svg(EXT)}</span>
        </a></li>""" for i, (u, pub, t, sec) in enumerate(SRC_LIST))

MAIN = f'''<main id="main">

<section class="rt-hero" id="top" aria-labelledby="rt-h">
  <div class="wrap rt-hero-grid">
    <div class="rt-hero-txt">
      <nav class="crumbs" aria-label="مسار الصفحة" data-en-aria-label="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span aria-hidden="true">/</span><span aria-current="page" data-en="Rights hub">مركز الحقوق</span></nav>
      <h1 id="rt-h" data-en="Know your <span class=&quot;hl&quot;>rights</span>">اعرفي <span class="hl">حقوقك</span></h1>
      <p class="lead" data-en="Your rights by situation, in plain words: which law applies, what to do, what you'll need, and where to go.">حقوقك حسب الموقف اللي بتمرّي بيه، بكلام بسيط: أي قانون بيحميكِ، تعملي إيه، هتحتاجي إيه، وتروحي فين.</p>
      <p class="rt-upd">{svg(IC['clock'])}<span data-en="Last updated: 25 December 2026">آخر تحديث: ٢٥ ديسمبر ٢٠٢٦</span></p>
      <nav class="rt-toc" aria-label="محتوى الصفحة" data-en-aria-label="On this page">
        <a href="#situations" data-en="Choose your situation">اختاري موقفك</a>
        <a href="#basics" data-en="Basic rights">حقوق أساسية</a>
        <a href="#changing" data-en="Changing laws">قوانين بتتغير</a>
        <a href="#where" data-en="Where to go">تروحي فين</a>
        <a href="#sources" data-en="Sources">المصادر</a>
      </nav>
    </div>
    <div class="rt-hero-art" aria-hidden="true">
      <div class="rt-art rt-art--a"><small data-en="Constitution">الدستور</small><b data-en="Art. 11">مادة ١١</b><span data-en="Equality and protection from violence">مساواة وحماية من العنف</span></div>
      <div class="rt-art rt-art--b"><small data-en="Constitution">الدستور</small><b data-en="Art. 53">مادة ٥٣</b><span data-en="No discrimination">ممنوع التمييز</span></div>
      <span class="rt-art-ico">{svg(IC['scale'])}</span>
      <i class="dia rt-d1"></i><i class="dia dia--coral rt-d2"></i>
    </div>
  </div>
</section>

<section class="rt-sec" id="situations" aria-labelledby="sit-h">
  <div class="wrap">
    <div class="rt-head">
      <p class="eyebrow" data-en="Step 1">الخطوة ١</p>
      <h2 id="sit-h" data-en="Choose your situation">اختاري موقفك</h2>
      <p class="rt-sub" data-en="Each topic explains the law, the steps, the papers you'll need and where to go. Topics open on the current هي site for now.">كل موضوع بيشرح القانون، والخطوات، والورق اللي هتحتاجيه، وتروحي فين. المواضيع بتفتح دلوقتي على موقع هي الحالي.</p>
    </div>
    <div class="rt-sgrid">{''.join(sit_group(*g) for g in SIT)}
    </div>
  </div>
</section>

<section class="rt-sec rt-basics" id="basics" aria-labelledby="bas-h">
  <div class="wrap rt-basics-grid">
    <div class="rt-head">
      <p class="eyebrow" data-en="Egyptian Constitution 2014">دستور مصر ٢٠١٤</p>
      <h2 id="bas-h" data-en="Basic rights">حقوق أساسية</h2>
      <p class="rt-sub" data-en="Three rights the constitution guarantees you, whatever your situation.">تلات حقوق الدستور بيضمنهم ليكِ، مهما كان موقفك.</p>
    </div>
    <ol class="rt-rights">
      <li><span class="rt-num" aria-hidden="true">١</span><div><p data-en="Women and men are equal in civil, political, economic, social and cultural rights.">الست والراجل متساويين في الحقوق المدنية والسياسية والاقتصادية والاجتماعية والثقافية.</p><span class="rt-art-chip" data-en="Constitution · Article 11">الدستور · المادة ١١</span></div></li>
      <li><span class="rt-num" aria-hidden="true">٢</span><div><p data-en="The state must protect women from all forms of violence.">الدولة ملزمة تحمي الستات من كل أشكال العنف.</p><span class="rt-art-chip" data-en="Constitution · Article 11">الدستور · المادة ١١</span></div></li>
      <li><span class="rt-num" aria-hidden="true">٣</span><div><p data-en="Discrimination between citizens on the basis of sex, disability or any other ground is prohibited.">ممنوع التمييز بين المواطنين بسبب الجنس أو الإعاقة أو أي سبب تاني.</p><span class="rt-art-chip" data-en="Constitution · Article 53">الدستور · المادة ٥٣</span></div></li>
    </ol>
  </div>
</section>

<section class="rt-sec" id="changing" aria-labelledby="chg-h">
  <div class="wrap">
    <div class="rt-head">
      <p class="eyebrow" data-en="As of December 2026">لحد ديسمبر ٢٠٢٦</p>
      <h2 id="chg-h" data-en="Laws that are changing">قوانين بتتغير</h2>
      <p class="rt-sub" data-en="Until a new law is passed and takes effect, the current laws still apply.">لحد ما القانون الجديد يتقر ويتطبق، القوانين الحالية هي اللي شغالة.</p>
    </div>
    <div class="rt-laws">
      <article class="rt-law" style="--ac:var(--violet)">
        <span class="rt-status" data-en="Not passed yet">لسه ماتقرّش</span>
        <h3 data-en="New personal status (family) law">قانون الأحوال الشخصية (الأسرة) الجديد</h3>
        <p data-en="The bill is in the House of Representatives. It has not been passed, so the old laws still apply.">المشروع في مجلس النواب، ولسه ماتقرّش. يعني القوانين القديمة لسه هي اللي شغالة.</p>
        <a class="rt-src" href="https://www.cairomubasher.com/262764" target="_blank" rel="noopener"><span data-en="Source: Cairo Mubasher">المصدر: القاهرة مباشر</span>{svg(EXT)}</a>
      </article>
      <article class="rt-law" style="--ac:var(--orchid)">
        <span class="rt-status" data-en="Postponed">اتأجل</span>
        <h3 data-en="New Criminal Procedure Law">قانون الإجراءات الجنائية الجديد</h3>
        <p data-en="Its implementation has been postponed to 1 October 2027.">تطبيقه اتأجل لـ ١ أكتوبر ٢٠٢٧.</p>
        <a class="rt-src" href="https://www.elnabaa.net/1195999" target="_blank" rel="noopener"><span data-en="Source: El Nabaa">المصدر: النبأ</span>{svg(EXT)}</a>
      </article>
    </div>
  </div>
</section>

<section class="rt-sec rt-where" id="where" aria-labelledby="whr-h">
  <div class="wrap">
    <div class="rt-head">
      <p class="eyebrow" data-en="Free help">مساعدة مجانية</p>
      <h2 id="whr-h" data-en="Where to go">تروحي فين</h2>
      <p class="rt-sub" data-en="Numbers are shown as they appear on the current هي rights page and are being verified with the team.">الأرقام زي ما هي على صفحة الحقوق الحالية في موقع هي، والفريق بيراجعها.</p>
    </div>
    <div class="rt-contacts">
      <article class="rt-c" style="--ac:var(--violet)">
        <div class="rt-c-top"><span class="rt-c-ico">{svg(IC['scale'])}</span>{vs(True)}</div>
        <div class="rt-c-id"><small data-en="National Council for Women">المجلس القومي للمرأة</small><h3 data-en="Women's Complaints Office">مكتب شكاوى المرأة</h3></div>
        <ul class="rt-facts">
          <li>{svg(IC['user'])}<span><b data-en="For:">لمين:</b> <span data-en="Egyptian women over 18">المصريات فوق ١٨ سنة</span></span></li>
          <li>{svg(IC['check'])}<span><b data-en="Offers:">بيقدّم:</b> <span data-en="Legal and social advice, initial psychological support, volunteer lawyers">استشارة قانونية واجتماعية، دعم نفسي أولي، ومحاميين متطوعين</span></span></li>
          <li>{svg(IC['clock'])}<span><b data-en="Hours:">المواعيد:</b> <span data-en="Every day, 9 AM to 9 PM">كل يوم من ٩ الصبح لـ ٩ بالليل</span> <span class="rt-tbv" data-en="(to be verified)">(بانتظار التحقق)</span></span></li>
        </ul>
        <div class="rt-c-acts">
          <a class="rt-call" href="tel:15115" dir="ltr">{svg(PHONE)}15115</a>
          <a class="rt-call rt-call--soft" href="https://wa.me/201007525600" target="_blank" rel="noopener" dir="ltr">{svg(IC['wa'])}01007525600<span class="sr-only" data-en="WhatsApp (opens in a new tab)">واتساب (بيفتح في تبويب جديد)</span></a>
        </div>
      </article>
      <article class="rt-c" style="--ac:var(--coral)">
        <div class="rt-c-top"><span class="rt-c-ico">{svg(IC['street'])}</span>{vs(False)}</div>
        <div class="rt-c-id"><small data-en="Immediate danger">طوارئ</small><h3 data-en="Police emergency">شرطة النجدة</h3></div>
        <ul class="rt-facts">
          <li>{svg(IC['user'])}<span><b data-en="For:">لمين:</b> <span data-en="Anyone in immediate danger">أي حد في خطر دلوقتي</span></span></li>
          <li>{svg(IC['check'])}<span><b data-en="When:">إمتى:</b> <span data-en="If you are in danger right now">لو إنتِ في خطر دلوقتي</span></span></li>
        </ul>
        <div class="rt-c-acts"><a class="rt-call" href="tel:122" dir="ltr">{svg(PHONE)}122</a></div>
      </article>
      <article class="rt-c" style="--ac:var(--teal)">
        <div class="rt-c-top"><span class="rt-c-ico">{svg(IC['girl'])}</span>{vs(False)}</div>
        <div class="rt-c-id"><small data-en="Children and teens">للأطفال والمراهقين</small><h3 data-en="Child Helpline">خط نجدة الطفل</h3></div>
        <ul class="rt-facts">
          <li>{svg(IC['user'])}<span><b data-en="For:">لمين:</b> <span data-en="Anyone under 18">أي حد أقل من ١٨ سنة</span></span></li>
          <li>{svg(IC['check'])}<span><b data-en="When:">إمتى:</b> <span data-en="To get help, or to report harm to a child">عشان تطلبي مساعدة، أو تبلّغي عن أذى لطفل</span></span></li>
        </ul>
        <div class="rt-c-acts"><a class="rt-call" href="tel:16000" dir="ltr">{svg(PHONE)}16000</a></div>
      </article>
    </div>
    <p class="rt-note">{svg(IC['scale'])}<span data-en="This information is for awareness and doesn't replace advice from a lawyer.">المعلومات دي للتوعية، وماتغنيش عن استشارة محامي.</span></p>
  </div>
</section>

<section class="rt-sec rt-sources" id="sources" aria-labelledby="src-h">
  <div class="wrap">
    <div class="rt-src-box">
      <div class="rt-src-head">
        <span class="rt-src-ico">{svg(SRCI)}</span>
        <div><h2 id="src-h" data-en="Sources">المصادر</h2><p data-en="Where the information on this page comes from. Each link opens the original source.">المعلومات اللي في الصفحة دي جاية منين. كل لينك بيفتح المصدر الأصلي.</p></div>
      </div>
      <ol class="rt-srcs">{SRCS}
      </ol>
    </div>
  </div>
</section>
</main>'''

s = open(D + 'labs.html', encoding='utf-8').read()
s = re.sub(r'<html[^>]*>', '<html lang="ar" dir="rtl" data-title-ar="مركز الحقوق · هي Shapes" data-title-en="Rights hub · هي Shapes">', s, 1)
s = re.sub(r'<title>.*?</title>', '<title>مركز الحقوق · هي Shapes</title>', s, 1)
s = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Arabic-first rights hub for women in Egypt: choose your situation (10 topics in two groups), basic constitutional rights (Articles 11 and 53), laws that are changing, where to go for help with verification labels, and sources.">', s, 1)
s = s.replace('<link rel="stylesheet" href="css/labs.css">', '<link rel="stylesheet" href="css/rights.css">')
a = s.index('<main id="main">'); b = s.index('</main>') + len('</main>')
s = s[:a] + MAIN + s[b:]
s = s.replace('<a href="rights.html" data-en="Rights hub">', '<a href="rights.html" aria-current="page" data-en="Rights hub">')
open(D + 'rights.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
