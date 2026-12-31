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
npm run build      # build إنتاجي
npm start          # تشغيل الـ build
npm test           # اختبارات vitest
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## البنية

```
src/
  app/
    page.tsx                    # الرئيسية
    layout.tsx                  # RTL + Header/Footer
    restaurants/page.tsx        # قائمة المطاعم (Suspense)
    restaurants/[slug]/page.tsx # قائمة المطعم
    cart/page.tsx               # السلّة
    orders/page.tsx             # الطلبات
    not-found.tsx
  components/
    Header.tsx  Footer.tsx
    RestaurantCard.tsx  RestaurantsBrowser.tsx
    MenuBrowser.tsx  CartView.tsx  OrdersView.tsx
  lib/
    types.ts     # الأنواع
    data.ts      # المطاعم و الأطباق (6 مطاعم، 30 طبق)
    pricing.ts   # حساب الأسعار و الفلترة (مختبر)
    status.ts    # مراحل الطلب + تنسيق العملة
    storage.ts   # طبقة localStorage
    store.ts     # hook useCart عبر useSyncExternalStore
tests/
  pricing.test.ts  catalog.test.ts
```

## ملاحظات

- البيانات تجريبية و محلية؛ الطلبات تتحفظ في المتصفح فقط.
- الدفع و التوصيل غير مرتبطين بخدمة حقيقية.
