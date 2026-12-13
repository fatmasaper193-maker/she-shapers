# هي Shapes

<div dir="rtl">

منصة **هي Shapes** لتمكين الستات والبنات: موقع كامل بالعربي (RTL) مع زرار تحويل للإنجليزي، معمول بـ HTML و CSS و JavaScript من غير أي build أو تثبيت.

## تشغيل المشروع

**أسهل طريقة:** نزّلي الريبو وافتحي `index.html` بالمتصفح (دبل كليك). كل حاجة شغالة على طول.

```bash
git clone https://github.com/fatmasaper193-maker/she-shapers.git
cd she-shapers
```

**أو بسيرفر محلي** (أحسن لتجربة الفيديوهات وكل الصفحات):

```bash
python3 -m http.server 8123
# وبعدين افتحي http://localhost:8123
```

أو في VS Code: إضافة **Live Server** ثم Open with Live Server على `index.html`.

**النسخة الأونلاين:** https://fatmasaper193-maker.github.io/she-shapers/

## لوحة الفريق (Team Dashboard) · نسخة تجريبية

- الدخول: `dashboard/login.html` (أو زرار «لوحة الفريق · تجريبي» العائم في الموقع، وده مؤقت ويتشال قبل الإطلاق من آخر `js/main.js`).
- حسابات تجريبية: `mona@team.example` (مديرة)، `reem@team.example` (محررة محتوى)، `yasmin@team.example` (مشرفة)، وكلمة السر لكلهم `Team2026`.
- منفصلة تمامًا عن حسابات الزائرات: حساب زائرة عمره ما بيدخل اللوحة.
- الأقسام حسب مخطط الـ IA: نظرة عامة، إدارة المحتوى، الإشراف، الطلبات، الإشعارات، الفريق والصلاحيات، سجل النشاط. عناصر «الإصدار اللاحق» ظاهرة بس من غير وظائف.
- كل البيانات وهمية ومحفوظة في المتصفح (localStorage). مفيش سيرفر. الملفات: `dashboard/`، `css/dashboard.css`، `js/dashboard*.js`.

## ترتيب الملفات

| المكان | فيه إيه |
|---|---|
| `index.html` وباقي ملفات `.html` | صفحات الموقع (الرئيسية، من نحن، المجتمع، الفعاليات، الفرص، المساحة الآمنة، معامل الأمان الرقمي، الحساب وتسجيل الدخول...) |
| `design-system.html` | نظام التصميم: الألوان والخطوط والمكونات |
| `css/` | الـ tokens والمكونات وستايل كل صفحة |
| `js/` | التفاعل، الترجمة (`i18n.js`)، المساعد، المحاكاة، البيانات |
| `fonts/` | خط عبد الراضي برو (woff2) للعناوين |
| `assets/` | الشعار، الشخصيات، الصور، أيقونات المعامل، الفيديوهات والترجمة |
| `production/` | سكريبتات إنتاج الصفحات والفيديوهات واختبارات المحاكاة (للمطورين بس) |
| `docs/` | مراجع المشروع: التوجيه البصري، ملف الـ IA والـ User Flows (PDF)، صور الريفرنس، ملفات الخط الأصلية، والملفات اللي اترفعت أثناء الشغل |

## ملاحظات

- الأسماء والأرقام والشعارات والصور في صفحات زي "من نحن" **توضيحية** ولازم تتبدل ببيانات حقيقية قبل الإطلاق.
- أرقام المساعدة في لوحة "محتاجة مساعدة" محتاجة مراجعة من الفريق.

</div>

---

## English

**هي Shapes** is a women's empowerment platform. This is a static website (Arabic RTL first, with an English toggle), built with plain HTML/CSS/JS. No build step or dependencies.

### Run it

- Clone the repo and open `index.html` in a browser, or
- Serve it locally: `python3 -m http.server 8123` then open http://localhost:8123
- Live version (GitHub Pages): https://fatmasaper193-maker.github.io/she-shapers/

### Structure

- Root `*.html`: site pages. `design-system.html`: tokens and components.
- `css/`, `js/`, `fonts/` (Abd Elrady Pro), `assets/` (logo, characters, photos, videos, captions).
- `production/`: generator scripts and Playwright-style tests for the labs (developer use; the tests expect a server on port 8123).
- `docs/`: visual direction, Sitemap/IA/User Flows PDF, reference images, original font files, and working uploads.

Names, numbers, logos and stats on pages such as About are illustrative placeholders and must be replaced before launch.
