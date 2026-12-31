# مونجي ديزاد — Monji DZ

تطبيق طلب ماكلة أونلاين (food delivery web app) بالجزائر، مبني بـ **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4**، واجهة عربية RTL.

> ⚠️ هذا المشروع **نموذج أصلي مكتوب من الصفر** — ماشي نسخة من كود أي تطبيق آخر. التصميم و المحتوى و الكود جداد، مستوحين فقط من فكرة تطبيقات توصيل الماكلة في الجزائر.

## الميزات

- 🏠 صفحة رئيسية: hero، بحث، تصنيفات، مطاعم مشهورة
- 🔍 `/restaurants`: بحث + فلترة بالتصنيف (بيتزا، برغر، ساندويتش، طاجين، مشوي، حلويات، مشروبات)
- 🍽️ `/restaurants/[slug]`: قائمة المطعم مع إضافة/إنقاص الكميات
- 🛒 `/cart`: سلّة مع حساب المجموع + التوصيل، الحد الأدنى للطلب، نموذج التوصيل و طريقة الدفع (نقدًا / بطاقة)
- 📦 `/orders`: تتبع الطلب بشريط مراحل (تأكيد ← تحضير ← في الطريق ← توصيل)
- 💾 الحفظ في `localStorage` عبر `useSyncExternalStore`
- 💰 كل الأسعار بالدينار الجزائري (دج)

## التشغيل

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build إنتاجي (تصدير ساكن في out/ + sw.js)
npm test           # اختبارات vitest
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## البنية

```
src/
  app/
    page.tsx                    # الرئيسية
    layout.tsx                  # RTL + Header/Footer + PwaProvider
    restaurants/page.tsx        # قائمة المطاعم (Suspense)
    restaurants/[slug]/page.tsx # قائمة المطعم
    cart/page.tsx               # السلّة
    orders/page.tsx             # الطلبات
    not-found.tsx
  components/
    Header.tsx  Footer.tsx  PwaProvider.tsx
    RestaurantCard.tsx  RestaurantsBrowser.tsx
    MenuBrowser.tsx  CartView.tsx  OrdersView.tsx
  lib/
    types.ts     # الأنواع
    data.ts      # المطاعم و الأطباق
    pricing.ts   # حساب الأسعار و الفلترة (مختبر)
    status.ts    # مراحل الطلب + تنسيق العملة
    storage.ts   # طبقة localStorage
    store.ts     # hook useCart عبر useSyncExternalStore
public/
  manifest.webmanifest  sw.js  icons/*.png
scripts/
  gen-icons.mjs  gen-sw.mjs  verify-pwa.mjs
tests/
  pricing.test.ts  catalog.test.ts  pwa.test.ts
```

## 📱 نسخة التطبيق (PWA) — قابلة للتثبيت و تخدم بلا إنترنت

الموقع ولّى **تطبيق ويب تقدّمي (Progressive Web App)**:

- 📲 **تثبيت**: زر «ثبّت التطبيق» في الـ Header + بانر سفلي (بعد `beforeinstallprompt`)، و على iOS من Safari: «إضافة إلى الشاشة الرئيسية».
- 📴 **بلا إنترنت**: `public/sw.js` يقسّم الكاش (app shell لكل المسارات + `_next/static` cache-first + صفحات network-first مع fallback لـ `./`)، و في بانر حالة الاتصال.
- 🎨 **هوية التطبيق**: أيقونات 192/512 + maskable + apple-touch-icon (180) + favicon + `theme_color` + `manifest.webmanifest` (RTL، shortcuts للمطاعم/السلّة/طلباتي).
- 📦 **تصدير ساكن**: `output: "export"` — كل شي يتولّد في `out/`.

### الأوامر

```bash
npm run icons      # توليد الأيقونات (pure Node، بلا أدوات خارجية)
npm run build      # تصدير ساكن + حقن قائمة الـ precache في out/sw.js
npm run build:gh   # نفس الشي بمسار أساسي /monji-dzad (GitHub Pages)
npm run verify     # يشغّل out/ محليًا و يتحقق من manifest/sw/الأيقونات/كل المسارات
```

### النشر على GitHub Pages

1. انسخ `.github/workflows/deploy.yml` (موجود في `docs/ci/deploy.yml` إذا ما كانش في `.github/workflows/`).
2. ادفع التغييرات لفرع `main` — الـworkflow يبني، يتثبّت من `out/`، ثم ينشر `out/` على فرع `gh-pages`.
3. Pages مضبوط على **Source: gh-pages** — ما تحتاجش تبدّل شي.
4. الرابط: `https://sadekklaf.github.io/monji-dzad/`.

محليًا: `npm run build:gh && NEXT_PUBLIC_BASE_PATH=/monji-dzad npm run verify`.

## 🤖 تطبيق أندرويد (TWA) و Google Play

- مشروع TWA في `android-twa/` (Gradle 8.9 · AGP 8.5.2 · androidbrowserhelper 2.5.0).
- معرّف التطبيق `dz.monji.dzad` · الإصدار 1.0.0 (versionCode 1) · minSdk 21 · targetSdk 34.
- دليل الرفع الكامل في [`PLAY_STORE.md`](./PLAY_STORE.md).

## ملاحظات

- البيانات تجريبية و محلية؛ الطلبات تتحفظ في المتصفح فقط.
- الدفع و التوصيل غير مرتبطين بخدمة حقيقية.
