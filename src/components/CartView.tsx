"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CITIES, getRestaurant } from "@/lib/data";
import { useCart } from "@/lib/store";
import { formatDZD } from "@/lib/status";

export function CartView() {
  const router = useRouter();
  const {
    ready,
    lines,
    restaurantSlug,
    subtotal,
    deliveryFee,
    total,
    setQuantity,
    clearCart,
    placeOrder,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState<string>(CITIES[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const restaurant = restaurantSlug ? getRestaurant(restaurantSlug) : undefined;
  const belowMin = !!restaurant && subtotal < restaurant.minOrder;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!customerName.trim()) return setError("أدخل اسمك باش نعرفو لمن نوصلو الطلب");
    if (phone.trim().length < 9) return setError("أدخل رقم هاتف صحيح");
    if (address.trim().length < 5) return setError("أدخل عنوان توصيل واضح");
    setSubmitting(true);
    const result = placeOrder({
      customerName,
      phone,
      city,
      address,
      notes,
      paymentMethod,
    });
    setSubmitting(false);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    router.push(`/orders?placed=${result.id}`);
  }

  if (!ready) {
    return (
      <div className="py-20 text-center text-sm text-stone-400">
        جاري تحميل السلّة…
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-10 text-center">
        <div className="text-5xl">🛒</div>
        <h2 className="mt-3 text-lg font-bold text-stone-800">
          سلّتك فارغة
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          شوف المطاعم المتوفرة و اختار اللي يعجبك.
        </p>
        <Link
          href="/restaurants"
          className="mt-4 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          تصفح المطاعم
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div>
        <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-orange-50 pb-3">
            <div>
              <h2 className="font-extrabold text-stone-900">
                {restaurant?.name ?? "سلّتك"}
              </h2>
              {restaurant && (
                <p className="text-xs text-stone-500">
                  📍 {restaurant.commune}، {restaurant.city}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-red-500 hover:underline"
            >
              امسح السلّة
            </button>
          </div>

          <ul className="divide-y divide-orange-50">
            {lines.map((line) => (
              <li key={line.dishId} className="flex items-center gap-3 py-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-2xl">
                  {line.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-stone-900">
                    {line.name}
                  </p>
                  <p className="text-xs text-stone-500">
                    {formatDZD(line.price)} للوحدة
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 p-1">
                  <button
                    type="button"
                    aria-label="إنقاص"
                    onClick={() => setQuantity(line.dishId, line.quantity - 1)}
                    className="grid h-7 w-7 place-items-center rounded-full bg-white text-sm font-bold text-brand-dark shadow-sm"
                  >
                    −
                  </button>
                  <span className="min-w-4 text-center text-sm font-bold text-stone-800">
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="زيادة"
                    onClick={() => setQuantity(line.dishId, line.quantity + 1)}
                    className="grid h-7 w-7 place-items-center rounded-full bg-brand text-sm font-bold text-white shadow-sm"
                  >
                    +
                  </button>
                </div>
                <span className="w-20 text-end text-sm font-extrabold text-brand-dark">
                  {formatDZD(line.price * line.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 space-y-1.5 border-t border-orange-50 pt-3 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>مجموع الأطباق</span>
              <span>{formatDZD(subtotal)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>التوصيل</span>
              <span>{formatDZD(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-stone-900">
              <span>الإجمالي</span>
              <span>{formatDZD(total)}</span>
            </div>
          </div>

          {belowMin && restaurant && (
            <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-800">
              🧾 الحد الأدنى للطلب في هذا المطعم هو{" "}
              {formatDZD(restaurant.minOrder)}. زيد شوية أطباق باش تقدر تأكد
              الطلب.
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="h-fit rounded-3xl border border-orange-100 bg-white p-5 shadow-sm"
      >
        <h2 className="text-lg font-extrabold text-stone-900">
          معلومات التوصيل
        </h2>

        {error && (
          <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
            {error}
          </div>
        )}

        <label className="mt-4 block text-xs font-bold text-stone-600">
          الاسم الكامل
          <input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-orange-100 px-3 py-2.5 text-sm outline-none focus:border-brand"
            placeholder="مثال: محمد أمين"
          />
        </label>

        <label className="mt-3 block text-xs font-bold text-stone-600">
          رقم الهاتف
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputMode="tel"
            dir="ltr"
            className="mt-1.5 w-full rounded-xl border border-orange-100 px-3 py-2.5 text-sm outline-none focus:border-brand"
            placeholder="0550 00 00 00"
          />
        </label>

        <label className="mt-3 block text-xs font-bold text-stone-600">
          الولاية
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-orange-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="mt-3 block text-xs font-bold text-stone-600">
          العنوان
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-orange-100 px-3 py-2.5 text-sm outline-none focus:border-brand"
            placeholder="الحي، الشارع، رقم العمارة…"
          />
        </label>

        <label className="mt-3 block text-xs font-bold text-stone-600">
          ملاحظات (اختياري)
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="mt-1.5 w-full resize-none rounded-xl border border-orange-100 px-3 py-2.5 text-sm outline-none focus:border-brand"
            placeholder="بلا بصلة، صوص زايد…"
          />
        </label>

        <div className="mt-4">
          <p className="text-xs font-bold text-stone-600">طريقة الدفع</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                { id: "cash", label: "💵 نقدًا", hint: "عند الاستلام" },
                { id: "card", label: "💳 بطاقة", hint: "CIB / Edahabia" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPaymentMethod(m.id)}
                className={`rounded-2xl border px-3 py-2.5 text-start text-xs font-bold transition ${
                  paymentMethod === m.id
                    ? "border-brand bg-orange-50 text-brand-dark"
                    : "border-orange-100 text-stone-600 hover:border-brand/40"
                }`}
              >
                <span className="block">{m.label}</span>
                <span className="block text-[10px] font-normal text-stone-400">
                  {m.hint}
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={belowMin || submitting}
          className="mt-5 w-full rounded-2xl bg-brand py-3 text-sm font-extrabold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "جاري التأكيد…" : `تأكيد الطلب — ${formatDZD(total)}`}
        </button>
        <p className="mt-2 text-center text-[11px] text-stone-400">
          بتأكيدك للطلب أنت توافق على شروط الخدمة.
        </p>
      </form>
    </div>
  );
}
