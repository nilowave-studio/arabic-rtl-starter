# قالب عربي RTL — Arabic RTL Starter

قالب بداية عربي كامل الاتجاه (من اليمين لليسار)، مبني بـ **Next.js (App Router) + TypeScript + Tailwind CSS 4**. صُمم عربي أولاً، وليس ترجمة لقالب إنجليزي.

From the land of the Nile to the world — بواسطة [Nilowave](https://nilowave.pages.dev/).

**ديمو مباشر / Live demo:** <https://nilowave-studio.github.io/arabic-rtl-starter/>

**نسخة HTML وCSS وJS من غير build:** مجلد [`html-starter/`](html-starter) — صفحة عربية كاملة من غير Next.js ومن غير أي مكتبة.

## لماذا هذا القالب؟

معظم قوالب Next.js إنجليزية الاتجاه، وتحويلها للعربية يعني مطاردة مئات التفاصيل: هوامش مقلوبة، أسهم تشير للاتجاه الخاطئ، وأرقام مكسورة. هذا القالب يبدأ صحيحاً من أول سطر.

## ما الذي بالداخل؟

- `app/layout.tsx` — `<html lang="ar" dir="rtl">` وخط Cairo عبر `next/font` مع تحميل محسّن
- `app/globals.css` — إعداد Tailwind 4 مع لوحة ألوان قابلة للتعديل وملاحظات RTL موثقة
- `components/` — Navbar و Button و FeatureCard كنماذج جاهزة للتعديل
- صفحة هبوط عربية كاملة كنموذج عملي

## البدء

```bash
npm install
npm run dev
```

ثم افتح http://localhost:3000

## قواعد RTL في Tailwind 4 (مهمة)

Tailwind 4 يستخدم الخصائص المنطقية تلقائياً، فهذه الكلاسات تنقلب مع الاتجاه بدون إعداد:

| استخدم (منطقي) | بدلاً من (فيزيائي) |
| --- | --- |
| `ms-4` / `me-4` | `ml-4` / `mr-4` |
| `ps-6` / `pe-6` | `pl-6` / `pr-6` |
| `start-0` / `end-0` | `left-0` / `right-0` |
| `text-start` / `text-end` | `text-left` / `text-right` |

- الأسهم التي تعني «التقدّم» أو «التالي» تحتاج قلباً يدوياً في RTL: أضف `rtl:-scale-x-100`.
- الأرقام والأسعار: استخدم class الجاهز `.nums-latin` لأرقام غربية ثابتة العرض.
- لتغيير الخط إلى Tajawal أو IBM Plex Sans Arabic: عدّل `app/layout.tsx` فقط.

## التبديل بين العربية والإنجليزية

القالب يبدأ عربياً. لدعم اللغتين معاً غيّر `lang` و `dir` ديناميكياً في `layout.tsx` حسب لغة الصفحة، وكل الهوامش المنطقية ستنقلب وحدها.

## نسخة Pro

نسخة مدفوعة بصفحات إضافية (تسعير، لوحة تحكم، نماذج جاهزة) قريباً على [Gumroad](https://nilowave.gumroad.com/).

## الترخيص

الكود مرخّص بـ MIT: خده وعدّل عليه وانشره، بشرط الإبقاء على إشعار حقوق النشر. راجع [LICENSE](LICENSE).

المنتجات اللي القالب بيوصّل ليها (القوالب المدفوعة والتطبيقات) لسه برخصة نايلو ويف ستوديو 1.0 — استخدام فقط.

---

# Arabic RTL Starter (English)

A complete RTL (right-to-left) Arabic starter template built with **Next.js (App Router) + TypeScript + Tailwind CSS 4**. Designed Arabic-first, not translated from an English template.

From the land of the Nile to the world — by [Nilowave](https://nilowave.pages.dev/).

**No-build HTML/CSS/JS version:** [`html-starter/`](html-starter) — a complete Arabic RTL page with no framework and no build step.

## Why this starter?

Most Next.js starters are LTR. Turning one Arabic means hunting hundreds of details: flipped margins, arrows pointing the wrong way, broken numbers. This template starts correct from the first line.

## Features

- `app/layout.tsx` — `<html lang="ar" dir="rtl">` and the Cairo font via `next/font` with optimized loading
- `app/globals.css` — Tailwind 4 setup with an editable color palette and documented RTL notes
- `components/` — Navbar, Button and FeatureCard as ready-to-edit examples
- A complete Arabic landing page as a working sample

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## RTL notes (Tailwind 4)

Tailwind 4 uses logical properties automatically. Always prefer the logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) over physical ones. Directional arrows still need a manual flip: add `rtl:-scale-x-100`. Use the included `.nums-latin` class for fixed-width western digits. To switch the font to Tajawal or IBM Plex Sans Arabic, edit `app/layout.tsx` only.

## License

The code is MIT licensed: take it, change it, ship it, and keep the copyright notice. See [LICENSE](LICENSE).

The products this starter links to (the paid templates and apps) stay under the Nilowave Studio License 1.0: use only.
