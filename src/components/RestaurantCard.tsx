import Link from "next/link";
import type { Restaurant } from "@/lib/types";
import { formatDZD } from "@/lib/status";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link
      href={`/restaurants/${restaurant.slug}`}
      className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        className="grid h-32 place-items-center text-6xl"
        style={{
          background: `linear-gradient(135deg, ${restaurant.accent}22, ${restaurant.accent}44)`,
        }}
      >
        <span className="transition group-hover:scale-110">{restaurant.coverEmoji}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-extrabold text-stone-900">{restaurant.name}</h3>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
            ★ {restaurant.rating}
          </span>
        </div>
        <p className="mt-1 text-xs text-stone-500">{restaurant.tagline}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-stone-500">
          <span>🛵 {restaurant.deliveryMinutes[0]}–{restaurant.deliveryMinutes[1]} دقيقة</span>
          <span>🚚 {formatDZD(restaurant.deliveryFee)}</span>
          <span>📍 {restaurant.commune}</span>
        </div>
      </div>
    </Link>
  );
}
