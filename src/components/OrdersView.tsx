"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/lib/store";
import { STATUS_FLOW, STATUS_META, formatDZD } from "@/lib/status";
import type { Order } from "@/lib/types";

function TrackingBar({ order }: { order: Order }) {
  const currentIndex = STATUS_FLOW.indexOf(order.status);
  return (
    <ol className="mt-4 flex items-center">
      {STATUS_FLOW.map((status, i) => {
        const done = currentIndex >= i;
        const meta = STATUS_META[status];
        return (
          <li key={status} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <span
                className={`grid h-9 w-9 place-items-center rounded-full text-base transition ${
                  done
                    ? "bg-brand text-white shadow"
                    : "bg-stone-100 text-stone-400"
                }`}
              >
                {meta.emoji}
              </span>
              <span
                className={`text-[10px] font-bold ${
                  done ? "text-brand-dark" : "text-stone-400"
                }`}
              >
                {meta.label}
              </span>
            </div>
            {i < STATUS_FLOW.length - 1 && (
              <div
                className={`mx-1 mb-4 h-1 flex-1 rounded-full ${
                  currentIndex > i ? "bg-brand" : "bg-stone-100"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function OrdersView() {
  const { ready, orders } = useCart();
  const searchParams = useSearchParams();
  const placedId = searchParams.get("placed");

  if (!ready) {
    return (
      <div className="py-20 text-center text-sm text-stone-400">
        جاري تحميل الطلبات…
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-10 text-center">
        <div className="text-5xl">📦</div>
        <h2 className="mt-3 text-lg font-bold text-stone-800">
          ما عندك حتى طلب بعد
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          اطلب من المطاعم المتوفرة و راح يبان هنا.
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
    <div className="space-y-4">
      {orders.map((order) => {
        const meta = STATUS_META[order.status];
        const isNew = order.id === placedId;
        return (
          <article
            key={order.id}
            className={`rounded-3xl border bg-white p-5 shadow-sm ${
              isNew ? "border-brand" : "border-orange-100"
            }`}
          >
            {isNew && (
              <div className="mb-3 rounded-2xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700">
                🎉 تم إرسال طلبك بنجاح! رقم الطلب{" "}
                <span dir="ltr">{order.id}</span>
              </div>
            )}

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-extrabold text-stone-900">
                  {order.restaurantName}
                </h2>
                <p className="text-xs text-stone-400">
                  رقم الطلب:{" "}
                  <span dir="ltr" className="font-bold">
                    {order.id}
                  </span>
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-bold ${meta.tone}`}
              >
                {meta.emoji} {meta.label}
              </span>
            </div>

            <TrackingBar order={order} />

            <p className="mt-3 text-xs text-stone-500">{meta.hint}</p>

            <ul className="mt-4 space-y-1.5 border-t border-orange-50 pt-3 text-sm">
              {order.lines.map((line) => (
                <li
                  key={line.dishId}
                  className="flex justify-between text-stone-600"
                >
                  <span>
                    {line.emoji} {line.name}{" "}
                    <span className="text-xs text-stone-400">
                      × {line.quantity}
                    </span>
                  </span>
                  <span>{formatDZD(line.price * line.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex justify-between border-t border-orange-50 pt-3 text-sm">
              <span className="text-stone-500">
                {order.paymentMethod === "cash" ? "💵 نقدًا" : "💳 بطاقة"} —{" "}
                {order.address}، {order.city}
              </span>
              <span className="font-extrabold text-stone-900">
                {formatDZD(order.total)}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
