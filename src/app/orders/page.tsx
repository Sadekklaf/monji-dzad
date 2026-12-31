import { Suspense } from "react";
import { OrdersView } from "@/components/OrdersView";

export const metadata = {
  title: "طلباتي | مونجي ديزاد",
};

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-5 text-2xl font-black text-stone-900">طلباتي</h1>
      <Suspense fallback={<div className="py-20 text-center text-sm text-stone-400">جاري التحميل…</div>}>
        <OrdersView />
      </Suspense>
    </div>
  );
}
