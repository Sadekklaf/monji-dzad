import Link from "next/link";
import { BRAND } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-orange-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-brand text-lg">
              🛵
            </span>
            <span className="text-base font-extrabold text-brand-dark">
              مونجي <span className="text-brand">ديزاد</span>
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 text-stone-500">
            {BRAND.slogan}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-stone-800">روابط سريعة</h4>
          <ul className="mt-3 space-y-2 text-sm text-stone-500">
            <li>
              <Link href="/restaurants" className="hover:text-brand">
                كل المطاعم
              </Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-brand">
                تتبع طلباتي
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-brand">
                سلّة الطلبات
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-stone-800">خدماتنا</h4>
          <ul className="mt-3 space-y-2 text-sm text-stone-500">
            <li>توصيل سريع داخل المدينة</li>
            <li>الدفع نقدًا عند الاستلام</li>
            <li>متابعة الطلب حتى باب الدار</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-orange-50 py-4 text-center text-xs text-stone-400">
        © {BRAND.name} — كل الحقوق محفوظة
      </div>
    </footer>
  );
}
