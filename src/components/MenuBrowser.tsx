"use client";

import { useMemo, useState } from "react";
import type { Dish } from "@/lib/types";
import { useCart } from "@/lib/store";
import { formatDZD } from "@/lib/status";
import Link from "next/link";

export function MenuBrowser({ dishes }: { dishes: Dish[] }) {
  const { addDish, lines, setQuantity, itemCount, total } = useCart();
  const [notice, setNotice] = useState<string | null>(null);

  const quantityOf = useMemo(() => {
    const map = new Map<string, number>();
    lines.forEach((l) => map.set(l.dishId, l.quantity));
    return map;
  }, [lines]);

  function handleAdd(dishId: string) {
    const res = addDish(dishId);
    setNotice(res.ok ? null : (res.message ?? "تعذّر إضافة الطبق"));
  }

  return (
    <div>
      {notice && (
        <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {notice}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {dishes.map((dish) => {
          const qty = quantityOf.get(dish.id) ?? 0;
          return (
            <div
              key={dish.id}
              className="flex gap-3 rounded-2xl border border-orange-100 bg-white p-3 shadow-sm"
            >
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-orange-50 text-3xl">
                {dish.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-stone-900">
                    {dish.name}
                    {dish.popular && (
                      <span className="ms-2 rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-bold text-brand">
                        الأكثر طلبًا
                      </span>
                    )}
                  </h4>
                  <span className="shrink-0 text-sm font-extrabold text-brand-dark">
                    {formatDZD(dish.price)}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs text-stone-500">
                  {dish.description}
                </p>

                <div className="mt-2">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => handleAdd(dish.id)}
                      className="rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-white transition hover:bg-brand-dark"
                    >
                      + أضف للسلّة
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 p-1">
                      <button
                        type="button"
                        aria-label="إنقاص"
                        onClick={() => setQuantity(dish.id, qty - 1)}
                        className="grid h-7 w-7 place-items-center rounded-full bg-white text-sm font-bold text-brand-dark shadow-sm"
                      >
                        −
                      </button>
                      <span className="min-w-5 text-center text-sm font-bold text-stone-800">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label="زيادة"
                        onClick={() => setQuantity(dish.id, qty + 1)}
                        className="grid h-7 w-7 place-items-center rounded-full bg-brand text-sm font-bold text-white shadow-sm"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {itemCount > 0 && (
        <div className="sticky bottom-4 mt-6 z-30">
          <Link
            href="/cart"
            className="flex items-center justify-between rounded-2xl bg-stone-900 px-5 py-3 text-sm font-bold text-white shadow-lg"
          >
            <span>
              🛒 {itemCount} عنصر في السلّة — {formatDZD(total)}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1">
              كمّل الطلب ←
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
