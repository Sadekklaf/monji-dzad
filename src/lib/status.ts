import type { OrderStatus } from "./types";

export const STATUS_FLOW: OrderStatus[] = [
  "confirmed",
  "preparing",
  "on_the_way",
  "delivered",
];

export const STATUS_META: Record<
  OrderStatus,
  { label: string; hint: string; emoji: string; tone: string }
> = {
  pending: {
    label: "في الانتظار",
    hint: "الطلب وصل للمطعم و راح يتأكد قريبًا",
    emoji: "⏳",
    tone: "bg-amber-50 text-amber-800 border-amber-200",
  },
  confirmed: {
    label: "تم التأكيد",
    hint: "المطعم قبل الطلب و بدأ التجهيز",
    emoji: "✅",
    tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  preparing: {
    label: "قيد التحضير",
    hint: "الطيّاب راه يديرلك الطلب",
    emoji: "👨‍🍳",
    tone: "bg-orange-50 text-orange-800 border-orange-200",
  },
  on_the_way: {
    label: "في الطريق",
    hint: "الساعي خرج بالطلب و راه جاي",
    emoji: "🛵",
    tone: "bg-sky-50 text-sky-800 border-sky-200",
  },
  delivered: {
    label: "تم التوصيل",
    hint: "صحّة و راحة، بالهناء و الشفاء",
    emoji: "🎉",
    tone: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  cancelled: {
    label: "ملغى",
    hint: "تم إلغاء الطلب",
    emoji: "❌",
    tone: "bg-red-50 text-red-800 border-red-200",
  },
};

export function formatDZD(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US").replace(/,/g, " ")} دج`;
}
