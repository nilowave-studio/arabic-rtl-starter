# Arabic RTL HTML starter

A complete, Arabic-first RTL page in plain **HTML, CSS and JavaScript**. No build step, no dependencies, no framework: download the folder, open `index.html`, and you have a working right-to-left page.

Part of the [Arabic RTL Starter](../) family by **Nilowave** — from the land of the Nile to the world.

**Live demo:** <https://nilowave-studio.github.io/arabic-rtl-starter/>

## What's inside

| File | What it gives you |
| --- | --- |
| `index.html` | Sticky header, hero, feature cards, a form, a filterable and sortable table, RTL notes, footer |
| `styles.css` | Navy + gold theme, light and dark, built only on logical properties |
| `app.js` | Theme toggle saved in `localStorage`, mobile nav, form validation in Arabic, table filter and sort |

## Use it

1. Download this folder (or clone the repo).
2. Open `html-starter/index.html` in any browser — it runs straight from the filesystem.
3. To use it in your own project, copy the three files and edit:
   - the colour and font variables at the top of `styles.css`
   - the content in `index.html`

## RTL notes

- Every spacing rule uses logical properties (`margin-inline`, `padding-inline`, `inset-inline`), so the whole layout flips when you change `dir`.
- Arrows that mean "next" still need a manual flip in RTL: `transform: scaleX(-1)`.
- Numeric columns use `font-variant-numeric: tabular-nums` so digits line up.
- Latin code snippets are isolated with `unicode-bidi: isolate`, so they don't break the Arabic word order around them.
- Fonts: the system Arabic stack comes first. To use Cairo from Google Fonts, add one `@import` line and set `--font-ar`.

## Accessibility

Skip link, visible `:focus-visible` outlines, `aria-pressed` on the theme button, `aria-expanded` on the mobile menu, labelled inputs, errors tied to fields with `aria-invalid`, and `prefers-reduced-motion` respected.

## Licence

MIT: take it, change it, ship it, and keep the copyright notice. See [LICENSE](../LICENSE).

The products it links to stay under the Nilowave Studio License 1.0: use only.

---

# قالب عربي RTL — HTML

صفحة عربية كاملة الاتجاه بملفات **HTML وCSS وJavaScript** بس. مفيش build، مفيش مكتبات، مفيش فريموورك: نزّل المجلد، افتح `index.html`، وهتلاقي صفحة من اليمين لليسار شغالة.

جزء من عائلة [Arabic RTL Starter](../) من **Nilowave** — من أرض النيل إلى العالم.

## اللي جوه

| الملف | بيديك إيه |
| --- | --- |
| `index.html` | هيدر ثابت، هيرو، كروت، نموذج، جدول بفلترة وترتيب، ملاحظات RTL، فوتر |
| `styles.css` | ثيم كحلي وذهبي، نهاري وليلي، كله خصائص منطقية |
| `app.js` | تبديل الثيم محفوظ في `localStorage`، قائمة الموبايل، تحقق من النموذج بالعربي، فلترة وترتيب الجدول |

## طريقة الاستخدام

1. نزّل المجلد (أو اعمل clone للريبو).
2. افتح `html-starter/index.html` في أي متصفح — بيشتغل من الملفات مباشرة.
3. لو هتستخدمه في مشروعك، انسخ التلات ملفات وعدّل:
   - متغيرات الألوان والخط في أول `styles.css`
   - المحتوى في `index.html`

## ملاحظات RTL

- كل قواعد المسافات بخصائص منطقية (`margin-inline`، `padding-inline`، `inset-inline`)، فالصفحة تنقلب لوحدها لما تغيّر `dir`.
- الأسهم اللي معناها «التالي» لسه محتاجة قلب يدوي في RTL: `transform: scaleX(-1)`.
- الأعمدة الرقمية بتستخدم `font-variant-numeric: tabular-nums` عشان الأرقام تتراص.
- أكواد لاتينية معزولة بـ`unicode-bidi: isolate` عشان متكسرش ترتيب الكلام العربي حواليها.
- الخطوط: خط النظام العربي الأول. لو عايز Cairo من Google Fonts، ضيف سطر `@import` واحد وظبّط `--font-ar`.

## الوصول (Accessibility)

رابط تخطي، حدود واضحة عند التركيز، `aria-pressed` على زر الثيم، `aria-expanded` على قائمة الموبايل، تسميات للنماذج، أخطاء مربوطة بالحقول بـ`aria-invalid`، واحترام `prefers-reduced-motion`.

## الترخيص

الكود مرخّص بـ MIT: خده وعدّل عليه وانشره، بشرط الإبقاء على إشعار حقوق النشر. راجع [LICENSE](../LICENSE).

المنتجات اللي بيوصّل ليها لسه برخصة نايلو ويف ستوديو ١.٠ — استخدام فقط.
