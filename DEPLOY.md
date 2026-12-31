# نشر «مونجي ديزاد» أونلاين (3 خطوات)

## الخطوة 1 — إنشاء مستودع GitHub فارغ
1. افتح https://github.com/new
2. الاسم: `monji-dzad`
3. **لا** تفعّل "Add a README file" و **لا** "Add .gitignore" (المستودع لازم يكون فارغ تمامًا)
4. اضغط **Create repository**

## الخطوة 2 — رفع الكود
من داخل مجلد المشروع (بعد فكّ الـ ZIP):

```bash
git init -b main
git add .
git commit -m "Initial commit: Monji DZ"
git remote add origin https://github.com/<USERNAME>/monji-dzad.git
git push -u origin main
```

## الخطوة 3 — الاستيراد في Vercel
1. افتح https://vercel.com/new
2. اختر مستودع `monji-dzad` → **Import**
3. الإعدادات (Vercel يكتشفها تلقائيًا):
   - Framework Preset: **Next.js**
   - Build Command: `next build` (الافتراضي)
   - Output Directory: `.next` (الافتراضي)
   - Install Command: `npm install` (الافتراضي)
   - Root Directory: `./` (إذا رفعت المستودع من جذر المجلد)
   - Environment Variables: **لا شيء مطلوب**
4. اضغط **Deploy** → ستحصل على رابط مثل `https://monji-dzad.vercel.app`

## بدائل الاستضافة
- **Netlify:** https://app.netlify.com/start → Import from GitHub → Framework: Next.js (Netlify يُدير `next build` تلقائيًا عبر إضافة Next.js Runtime)
- **Cloudflare Pages:** https://dash.cloudflare.com → Workers & Pages → Create → Pages → Connect Git → Framework preset: Next.js (Build command `npx next build`, Output `.next`)
- **VPS / أي سيرفر فيه Node.js 20+:**
  ```bash
  npm install
  npm run build
  npm start     # المنفذ الافتراضي 3000
  ```

## ملاحظات
- المشروع بلا قاعدة بيانات ولا مفاتيح API؛ البيانات تجريبية وتُحفَظ في `localStorage` للمتصفح.
- إذا أردت لاحقًا ربط الدفع والتوصيل الحقيقيين، ستحتاج إلى Backend/قاعدة بيانات (مثل Vercel Postgres/Supabase) وإعادة النشر.
