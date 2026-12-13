import re, html
D = '/home/user/he-site/'
e = lambda s: html.escape(s, quote=True)
def T(ar, en, tag='span', cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c} data-en="{e(en)}">{e(ar)}</{tag}>'

EXT = ('<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>')
WARN = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5v.5"/></svg>'

def svg(d): return f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
ICO = {
 'search': '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
 'eye': '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 'spark': '<path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z"/>',
 'badge': '<path d="M12 3l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.7 1 2.7-2.4 1.8-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9-2.4-1.8 1-2.7-1-2.7 2.4-1.8.9-2.9 3 .2z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
 'layers': '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 'scan': '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><path d="M8 12h8"/>',
 'shield': '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/>',
 'heart': '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M12 15.5s-3.2-1.9-3.2-4a1.7 1.7 0 013.2-.8 1.7 1.7 0 013.2.8c0 2.1-3.2 4-3.2 4z"/>',
 'key': '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/>',
 'lockck': '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3M9.5 15.5l1.8 1.8 3.2-3.3"/>',
 'devices': '<rect x="3" y="5" width="13" height="9" rx="1.5"/><path d="M1.5 17.5h16"/><rect x="17" y="9" width="5.5" height="10" rx="1.2"/>',
 'lock': '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3M12 14.5v2.5"/>',
 'alert': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-6 6.5-6 1.3 0 2.5.4 3.5 1"/><path d="M18 13v4M18 20v.2"/>',
 'camera': '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M17 7v.1"/>',
 'buoy': '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/>',
 'users': '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5c.5-3.3 3-5.5 6-5.5s5.5 2.2 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17.5 14c2 .4 3.4 2.2 3.7 4.5"/>',
 'chev': '<path d="M6 9l6 6 6-6"/>',
 'lockp': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 017 0v3"/>',
}
TICO = {'Google Lens':'search','TinEye':'eye','Google Gemini':'spark','OpenAI Verify':'badge','Content Credentials':'layers','Forensically':'scan',
 'StopNCII':'shield','Take It Down':'heart','Google · Account recovery':'key','Google · Secure a hacked account':'lockck','Google · Your devices':'devices',
 'Google · 2-Step Verification':'lock','Facebook · Hacked account':'alert','Instagram · Hacked account':'camera','Meta · Account recovery hub':'buoy'}
GRP = {
 'Find the original image': ('teal','search',('لو في صورة متعدّلة بتتنشر، ابدئي بإنك تعرفي جت منين.','If an edited photo is spreading, start by finding where it came from.')),
 'Check for AI and editing indicators': ('violet','spark',('الأدوات دي بتدوّر على علامات وبيانات جوه الصورة، ونتيجتها مؤشر مش حكم نهائي.','These tools look for marks and data inside the image. Their result is an indicator, not a final verdict.')),
 'Stop private images from spreading': ('coral','shield',None),
 'Google or Gmail account': ('teal','key',('روابط جوجل الرسمية بالترتيب: استرجعي الحساب، أمّنيه، راجعي الأجهزة، وبعدين فعّلي التحقق بخطوتين.',"Google's official links, in order: recover the account, secure it, review devices, then turn on 2-Step Verification.")),
 'Facebook and Instagram (Meta)': ('orchid','users',None),
}

def tool(t):
    wk = next(((k, v) for k, v in t['rows'] if k[1] in ('When to use it', "Who it's for")), None)
    rest = [(k, v) for k, v in t['rows'] if not wk or v is not wk[1]]
    det = ''
    if wk: det += f'<p class="tl-ans" data-en="{e(wk[1][1])}">{e(wk[1][0])}</p>'
    if rest: det += '<dl>' + ''.join(f'<div><dt data-en="{e(k[1])}">{e(k[0])}</dt><dd data-en="{e(v[1])}">{e(v[0])}</dd></div>' for k, v in rest) + '</dl>'
    if t.get('priv'): det += f'<p class="tl-priv">{svg(ICO["lockp"])}<span><b data-en="Privacy:">الخصوصية:</b> <span data-en="{e(t["priv"][1])}">{e(t["priv"][0])}</span></span></p>'
    q = ('مناسبة لمين؟', "Who is it for?") if wk and wk[0][1] == "Who it's for" else ('إمتى تستخدميها؟', 'When should I use it?')
    more = f'<details class="tl-more"><summary><span data-en="{q[1]}">{q[0]}</span>{svg(ICO["chev"])}</summary><div class="tl-det">{det}</div></details>'
    nm = t['name']; brand = ''
    if ' · ' in nm:
        b_, nm = nm.split(' · ', 1); brand = f'<span class="tl-brand" lang="en">{e(b_)}</span>'
    return f'''<li class="tl">
        <div class="tl-top">
          <span class="tl-ico">{svg(ICO[TICO[t["name"]]])}</span>
          <div class="tl-id">{brand}<h4 lang="en">{e(nm)}</h4>{T(*t["kind"], cls="tl-kind")}</div>
          <a class="tl-link" href="{e(t["url"])}" target="_blank" rel="noopener"><span data-en="Visit">زوري</span>{EXT}<span class="sr-only" data-en="the official site of {e(t["name"])} (opens in a new tab)">الموقع الرسمي لـ {e(t["name"])} (بيفتح في تبويب جديد)</span></a>
        </div>
        <p class="tl-what" data-en="{e(t["what"][1])}">{e(t["what"][0])}</p>
        {more}
      </li>'''

def section(sid, title, intro, warn_title, warns, groups, badge):
    w = ''.join(f'<li data-en="{e(x[1])}">{e(x[0])}</li>' for x in warns)
    g = ''
    for gr in groups:
        ac, ic, gi = GRP[gr['h'][1]]
        txt = gr.get('note') or gi
        note = f'<p class="tl-gnote" data-en="{e(txt[1])}">{e(txt[0])}</p>' if txt else ''
        g += f'''
    <div class="tl-group" style="--ac:var(--{ac})">
      <div class="tl-ghead"><span class="tl-gico">{svg(ICO[ic])}</span><div><h3 data-en="{e(gr["h"][1])}">{e(gr["h"][0])}</h3>{note}</div></div>
      <ul class="tl-grid">{"".join(tool(t) for t in gr["tools"])}</ul>
    </div>'''
    return f'''<!-- 2. EXTERNAL TOOLS & RESOURCES -->
<section class="bm-sec tl-sec" id="{sid}" aria-labelledby="{sid}-h">
  <div class="wrap">
    <div class="tl-head">
      <p class="tl-badge">{EXT}{T(*badge)}</p>
      <h2 id="{sid}-h" data-en="{e(title[1])}">{e(title[0])}</h2>
      <p class="bm-sub" data-en="{e(intro[1])}">{e(intro[0])}</p>
    </div>
    <div class="tl-warn" role="note"><h3>{WARN}{T(*warn_title)}</h3><ul>{w}</ul></div>{g}
  </div>
</section>

'''

# ---------- AI fake photos ----------
U = ('بترفعي إيه', 'What you upload'); W = ('إمتى تستخدميها', 'When to use it'); LIM = ('خلي بالك', 'Keep in mind'); FOR = ('مناسبة لمين', "Who it's for")
AI = section('tools',
    ('أدوات تفحصي وتحمي بيها صورك', 'Tools to check and protect your images'),
    ('دي مواقع خارجية مش تبع هي، وبتفتح في تبويب جديد. استخدميها لو حابة، ومش لازم تستخدمي أي أداة قبل ما تبلّغي.', "These are external sites, not part of هي, and they open in a new tab. Use them only if you want to. You don't need any tool before you report."),
    ('قبل ما تستخدمي أي أداة', 'Before you use any tool'),
    [('مفيش أداة واحدة تقدر تثبت إن الصورة مزيفة. النتيجة مؤشر، مش حكم نهائي.', 'No single tool can prove an image is fake. Results are indicators, not a final verdict.'),
     ('ماترفعيش أبدًا صورة عارية أو خاصة على مواقع الفحص أو الذكاء الاصطناعي.', 'Never upload a nude or intimate image to image-checking or AI websites.'),
     ('أي صورة بترفعيها بتروح للشركة صاحبة الموقع. اقري سياسة الخصوصية الأول.', 'Any image you upload goes to the company behind the site. Read its privacy policy first.'),
     ('مش لازم تفحصي الصورة عشان تبلّغي. البلاغ حقك في أي وقت.', "You don't need to check an image before reporting. You can report at any time.")],
    [
     {'h': ('دوري على أصل الصورة', 'Find the original image'), 'tools': [
        {'name': 'Google Lens', 'url': 'https://lens.google/', 'kind': ('بحث عكسي بالصورة', 'Reverse image search'),
         'what': ('بيدوّر بالصورة نفسها، وبيوريكي صور شبهها وأماكن ظهرت فيها على النت.', 'Searches with the image itself and shows similar images and where they appeared online.'),
         'rows': [(W, ('لو عايزة تلاقي الصورة الأصلية اللي اتعدّلت منها، أو تعرفي ظهرت فين.', 'To find the original photo it was edited from, or where it has appeared.')),
                  (U, ('سكرين شوت أو رابط للصورة المتداولة. مش صورة خاصة.', 'A screenshot or link of the circulating image. Not a private photo.'))],
         'priv': ('الصورة بتتبعت لجوجل.', 'The image is sent to Google.')},
        {'name': 'TinEye', 'url': 'https://tineye.com/', 'kind': ('بحث عكسي ومصدر الصورة', 'Reverse search and image source'),
         'what': ('بيدوّر على نسخ من نفس الصورة على النت، وبيساعدك تعرفي مصدرها.', 'Looks for copies of the same image online and helps you trace its source.'),
         'rows': [(W, ('لو عايزة تعرفي الصورة اتنشرت فين قبل كده ومين نشرها الأول.', 'To see where the image was published before and who posted it first.')),
                  (U, ('ملف الصورة أو رابطها.', 'The image file or its link.'))],
         'priv': ('الصورة بتترفع على موقع TinEye. اقري سياسة الخصوصية بتاعتهم.', "The image is uploaded to TinEye. Read their privacy policy.")}]},
     {'h': ('افحصي علامات الذكاء الاصطناعي والتعديل', 'Check for AI and editing indicators'), 'tools': [
        {'name': 'Google Gemini', 'url': 'https://support.google.com/gemini/answer/16722517', 'kind': ('علامة SynthID من جوجل', "Google's SynthID mark"),
         'what': ('ترفعي الصورة في Gemini وتسأليه «هل الصورة دي معمولة بالذكاء الاصطناعي؟». بيدوّر على علامة SynthID المخفية وبيانات Content Credentials.', 'Upload the image to Gemini and ask "Is this AI-generated?". It looks for the hidden SynthID watermark and Content Credentials.'),
         'rows': [(W, ('لو شاكة إن الصورة اتعملت أو اتعدّلت بأدوات جوجل.', 'If you suspect the image was made or edited with Google AI tools.')),
                  (U, ('صورة واحدة، ولازم تسجلي دخول بحساب جوجل.', 'One image, while signed in to a Google account.')),
                  (LIM, ('بيعرف بس محتوى أدوات جوجل. لو مالقاش علامة، ده مش معناه إن الصورة حقيقية.', "It only recognises content from Google AI tools. No mark doesn't mean the image is real."))],
         'priv': ('الصورة بتتبعت لجوجل. ماترفعيش صور خاصة.', "The image is sent to Google. Don't upload private photos.")},
        {'name': 'OpenAI Verify', 'url': 'https://openai.com/research/verify/', 'kind': ('علامات أدوات OpenAI', 'OpenAI tool markers'),
         'what': ('بيدوّر على علامات زي C2PA و SynthID بتقول إن الصورة غالبًا اتعملت أو اتعدّلت بأدوات OpenAI.', 'Checks for markers (C2PA and SynthID) showing an image was likely made or edited with OpenAI tools.'),
         'rows': [(W, ('لو شاكة إن الصورة اتعملت بـ ChatGPT أو أدوات OpenAI.', 'If you suspect the image was made with ChatGPT or other OpenAI tools.')),
                  (U, ('ملف واحد (PNG أو JPG أو WEBP أو GIF). الرفع معناه موافقتك على شروط OpenAI.', 'One file (PNG, JPG, WEBP or GIF). Uploading means agreeing to OpenAI\'s terms.')),
                  (LIM, ('لو مالقاش علامة، ده مش دليل إن الصورة مش متفبركة.', "Finding no marker doesn't prove the image isn't fabricated."))],
         'priv': ('الملف بيترفع على OpenAI. ماترفعيش صور خاصة.', "The file is uploaded to OpenAI. Don't upload private photos.")},
        {'name': 'Content Credentials', 'url': 'https://contentcredentials.org/verify', 'kind': ('تاريخ إنشاء الصورة وتعديلها', 'How the image was made and edited'),
         'what': ('بيعرض «بيانات الاعتماد» لو موجودة: البرنامج أو الجهاز اللي عمل الصورة، والتعديلات، ولو اتستخدم ذكاء اصطناعي.', 'Shows Content Credentials if present: the app or device that made the image, its edits, and whether AI was used.'),
         'rows': [(W, ('لو عايزة تعرفي الصورة اتعملت واتعدّلت إزاي.', 'To learn how the image was created and edited.')),
                  (U, ('ملف الصورة أو رابطها العام.', 'The image file or its public link.')),
                  (LIM, ('صور كتير مفيهاش البيانات دي أصلًا، وممكن تتشال من الصورة.', 'Many images have no credentials at all, and they can be removed.'))],
         'priv': ('اقري شروط الموقع قبل ما ترفعي ملف.', 'Read the site\'s terms before uploading a file.')},
        {'name': 'Forensically', 'url': 'https://29a.ch/photo-forensics/', 'kind': ('الـ Metadata وآثار التعديل', 'Metadata and editing traces'),
         'what': ('أدوات تبصي بيها على بيانات الملف (Metadata) وآثار تعديل محتملة، زي أجزاء متنسخة أو فرق في الضغط.', 'Tools to explore file metadata and possible editing traces, such as cloned areas or compression differences.'),
         'rows': [(W, ('لو حابة تبصي بنفسك على تفاصيل الملف.', 'If you want to look at the file details yourself.')),
                  (U, ('ملف الصورة. الموقع بيقول إن الصورة بتتعالج على جهازك ومش بتترفع.', 'The image file. The site says images are processed on your device and not uploaded.')),
                  (LIM, ('النتايج محتاجة خبرة وممكن تبقى مضللة. الموقع نفسه بيقول إنه «عدسة مكبرة» مش حكم.', 'Results need experience and can mislead. The site calls itself a "magnifying glass", not a verdict.'))]}]},
     {'h': ('احمي صورك الخاصة من الانتشار', 'Stop private images from spreading'),
      'note': ('دول مش أدوات فحص. الصورة مابتطلعش من جهازك: بيتعمل لها بصمة رقمية بس، والمنصات المشاركة بتستخدم البصمة عشان تمنع نشرها.', "These are not checking tools. The image never leaves your device: only a digital fingerprint (hash) is made, and partner platforms use it to block the image."),
      'tools': [
        {'name': 'StopNCII', 'url': 'https://stopncii.org/', 'kind': ('لو عندك ١٨ سنة أو أكتر', 'If you are 18 or over'),
         'what': ('بيمنع نشر الصور الخاصة أو العارية ليكِ على المنصات المشاركة، حتى لو متفبركة بالذكاء الاصطناعي.', 'Helps stop intimate or nude images of you, including AI deepfakes, being shared on partner platforms.'),
         'rows': [(FOR, ('لو كان عندك ١٨ سنة أو أكتر في الصورة.', 'If you were 18 or over in the image.')),
                  (U, ('مفيش رفع للصورة. البصمة بس هي اللي بتتبعت.', 'No image upload. Only the fingerprint is sent.')),
                  (LIM, ('بيشتغل على المنصات المشاركة بس.', 'It works on partner platforms only.'))]},
        {'name': 'Take It Down', 'url': 'https://takeitdown.ncmec.org/', 'kind': ('لو كنتِ أقل من ١٨ سنة', 'If you were under 18'),
         'what': ('خدمة من NCMEC بتساعد في إزالة أو منع نشر صور عارية أو جنسية اتاخدت وإنتِ أقل من ١٨ سنة.', 'An NCMEC service that helps remove or stop nude or sexual images taken when you were under 18.'),
         'rows': [(FOR, ('لو كان عندك أقل من ١٨ سنة وقت الصورة، حتى لو كبرتي دلوقتي.', 'If you were under 18 when the image was taken, even if you are older now.')),
                  (U, ('مفيش رفع للصورة. البصمة بس هي اللي بتتبعت.', 'No image upload. Only the fingerprint is sent.')),
                  (LIM, ('مش بيمنع النشر على كل المواقع، ومش بيشتغل على المنصات المشفّرة.', "It can't stop sharing on every site and doesn't work on encrypted platforms."))]}]}
    ],
    ('أدوات خارجية · بتفتح في موقع تاني', 'External tools · open on another site'))

# ---------- Account hacking ----------
HOW = ('تعملي إيه', 'What to do')
HK = section('recovery',
    ('روابط رسمية لاسترجاع وتأمين حسابك', 'Official links to recover and secure your account'),
    ('استخدمي الروابط دي أو التطبيق نفسه بس. أي حد بيعرض يرجّعلك حسابك مقابل فلوس، أو بيطلب الكود أو كلمة السر، غالبًا نصاب.', 'Use only these links or the app itself. Anyone offering to recover your account for money, or asking for your code or password, is likely a scammer.'),
    ('قبل ما تبدئي', 'Before you start'),
    [('اكتبي العنوان بنفسك أو استخدمي الروابط دي. ماتدوسيش على لينكات جاتلك في رسايل.', 'Type the address yourself or use these links. Don\'t tap links you received in messages.'),
     ('ماتديش كود التحقق أو كلمة السر لأي حد، حتى لو قال إنه من الدعم.', 'Never give your verification code or password to anyone, even if they say they are support.'),
     ('جوجل بتقول إنها مابتردش على مكالمات استرجاع، ومابتتعاملش مع خدمات استرجاع من طرف تالت.', "Google says it doesn't take recovery calls or work with third-party recovery services.")],
    [
     {'h': ('حساب جوجل أو جيميل', 'Google or Gmail account'), 'tools': [
        {'name': 'Google · Account recovery', 'url': 'https://accounts.google.com/signin/recovery', 'kind': ('لو مش قادرة تدخلي', "If you can't sign in"),
         'what': ('صفحة جوجل الرسمية لاسترجاع الحساب.', "Google's official account recovery page."),
         'rows': [(W, ('لو كلمة السر اتغيرت أو مش قادرة تدخلي خالص.', "If the password was changed or you can't sign in at all.")),
                  (HOW, ('جاوبي على الأسئلة على قد ما تقدري. المحاولات الغلط مش بتقفل عليكِ الاسترجاع.', "Answer the questions as best you can. Wrong guesses don't lock you out of recovery."))]},
        {'name': 'Google · Secure a hacked account', 'url': 'https://support.google.com/accounts/answer/6294825', 'kind': ('لو لسه بتدخلي', 'If you can still sign in'),
         'what': ('خطوات جوجل لتأمين حساب حد دخله من غير إذنك.', "Google's steps to secure an account someone accessed without permission."),
         'rows': [(W, ('لو جالك تنبيه دخول غريب أو شاكة إن حد دخل.', 'If you got a strange login alert or suspect someone got in.')),
                  (HOW, ('راجعي أحداث الأمان، غيّري كلمة السر، وراجعي إيميل ورقم الاسترجاع.', 'Review security events, change your password, and check your recovery email and phone.'))]},
        {'name': 'Google · Your devices', 'url': 'https://myaccount.google.com/device-activity', 'kind': ('الأجهزة المتصلة', 'Logged-in devices'),
         'what': ('بتوريكي كل الأجهزة اللي داخلة على حسابك دلوقتي.', 'Shows every device currently signed in to your account.'),
         'rows': [(W, ('بعد ما ترجعي الحساب، أو لو شاكة إن حد لسه جوه.', 'After recovering the account, or if you think someone is still in.')),
                  (HOW, ('اعملي خروج من أي جهاز مش بتاعك.', "Sign out of any device that isn't yours."))]},
        {'name': 'Google · 2-Step Verification', 'url': 'https://myaccount.google.com/signinoptions/two-step-verification', 'kind': ('التحقق بخطوتين', 'Two-step verification'),
         'what': ('بيطلب خطوة تانية غير كلمة السر عشان يدخل الحساب.', 'Asks for a second step besides your password to sign in.'),
         'rows': [(W, ('أول ما ترجعي حسابك.', 'As soon as you get your account back.')),
                  (HOW, ('شغّليه واختاري طريقة تحقق على موبايلك.', 'Turn it on and choose a verification method on your phone.'))]}]},
     {'h': ('فيسبوك وإنستجرام (ميتا)', 'Facebook and Instagram (Meta)'),
      'note': ('من ميتا: لو حد غيّر الإيميل بتاع حسابك، بتتبعت رسالة لإيميلك القديم فيها رابط يرجّع التغيير.', 'From Meta: if someone changed your account email, a message with a link to undo the change is sent to your previous email.'),
      'tools': [
        {'name': 'Facebook · Hacked account', 'url': 'https://www.facebook.com/hacked', 'kind': ('حساب فيسبوك مخترق', 'Hacked Facebook account'),
         'what': ('صفحة فيسبوك الرسمية لتأمين حساب مخترق.', "Facebook's official page to secure a hacked account."),
         'rows': [(W, ('لو حد غيّر بياناتك، أو بيبعت رسايل أو ينشر من حسابك.', 'If someone changed your details, or is messaging or posting from your account.')),
                  (HOW, ('اتبعي الخطوات. هيطلب منك تغيّري كلمة السر وتراجعي آخر عمليات الدخول.', "Follow the steps. You'll be asked to change your password and review recent logins."))]},
        {'name': 'Instagram · Hacked account', 'url': 'https://www.instagram.com/hacked', 'kind': ('حساب إنستجرام مخترق', 'Hacked Instagram account'),
         'what': ('صفحة إنستجرام الرسمية لاسترجاع وتأمين حساب مخترق.', "Instagram's official page to recover and secure a hacked account."),
         'rows': [(W, ('لو مش قادرة تدخلي حسابك أو حد غيّر بياناته.', "If you can't get into your account or someone changed its details.")),
                  (HOW, ('اختاري المشكلة اللي حصلت واتبعي الخطوات.', 'Choose what happened and follow the steps.'))]},
        {'name': 'Meta · Account recovery hub', 'url': 'https://www.meta.com/account-recovery-support/', 'kind': ('مساعدة إضافية', 'Extra help'),
         'what': ('مركز ميتا لاسترجاع الحسابات وتأمينها بعد الاسترجاع.', "Meta's hub for recovering accounts and keeping them secure afterwards."),
         'rows': [(W, ('لو الخطوات اللي فوق ماكفتش.', "If the steps above weren't enough.")),
                  (HOW, ('اختاري التطبيق والمشكلة، وكمّلي من هناك.', 'Pick the app and the problem, and continue from there.'))]}]}
    ],
    ('روابط رسمية خارجية · بتفتح في موقع تاني', 'Official external links · open on another site'))

def strip_video(s):
    if '<!-- 2. OPTIONAL SHORT VIDEO -->' in s:
        a = s.index('<!-- 2. OPTIONAL SHORT VIDEO -->'); b = s.index('<!-- 3. HELP -->'); s = s[:a] + s[b:]
    return s

META = {
 'cyberbullying': 'Arabic-first page about cyberbullying: a short interactive decision simulation with feedback, verified reporting channels with verification labels, platform reporting and blocking links, and a short privacy-conscious support form.',
 'blackmail': 'Arabic-first page about online blackmail: a short interactive decision simulation with feedback, help and official reporting channels with verification labels, evidence and image-protection links, and a short privacy-conscious support form.',
 'ai-fake-photos': 'Arabic-first page about AI-manipulated photos: a short interactive decision simulation, external tools to check and protect images with privacy warnings, verified reporting channels, image-removal links, and a short support form.',
 'account-hacking': 'Arabic-first page about account hacking: a short interactive decision simulation, official Google and Meta recovery and security links with when-to-use guidance, verified reporting channels, and a short support form.'}
for t in META:
    p = D + f'lab-{t}.html'; s = open(p, encoding='utf-8').read()
    s = strip_video(s)
    s = re.sub(r'<meta name="claude:search" content="[^"]*">', f'<meta name="claude:search" content="{META[t]}">', s)
    if '<!-- 2. EXTERNAL TOOLS' in s:
        a0 = s.index('<!-- 2. EXTERNAL TOOLS'); b0 = s.index('<!-- 3. HELP -->'); s = s[:a0] + s[b0:]
        s = s.replace('<a href="#tools" data-en="Tools">الأدوات</a>\n      ', '').replace('<a href="#recovery" data-en="Recovery links">روابط الاسترجاع</a>\n      ', '')
    if t == 'ai-fake-photos':
        s = s.replace('<!-- 3. HELP -->', AI + '<!-- 3. HELP -->')
        # StopNCII / Take It Down now live in the tools section
        s = re.sub(r'\s*<li><a href="https://stopncii.org/"[^\n]*</li>', '', s)
        s = re.sub(r'\s*<li><a href="https://takeitdown.ncmec.org/"[^\n]*</li>', '', s)
        s = s.replace('<a href="#help" data-en="Where to get help">', '<a href="#tools" data-en="Tools">الأدوات</a>\n      <a href="#help" data-en="Where to get help">')
    if t == 'account-hacking':
        s = s.replace('<!-- 3. HELP -->', HK + '<!-- 3. HELP -->')
        if 'data-en="Recover your account"' in s:
            a = s.index('<h3 data-en="Recover your account">'); a = s.rindex('<div class="hcard">', 0, a)
            b = s.index('</div>', s.index('</ul>', a)) + len('</div>')
            s = s[:a].rstrip() + '\n' + s[b:].lstrip('\n')
        s = s.replace('<a href="#help" data-en="Where to get help">', '<a href="#recovery" data-en="Recovery links">روابط الاسترجاع</a>\n      <a href="#help" data-en="Where to get help">')
    open(p, 'w', encoding='utf-8').write(s)
    print(t, 'video' in s.lower(), s.count('class="tl"'))
