import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, RESTAURANTS, getRestaurant } from "@/lib/data";
import { formatDZD } from "@/lib/status";
import { MenuBrowser } from "@/components/MenuBrowser";

export function generateStaticParams() {
  return RESTAURANTS.map((r) => ({ slug: r.slug }));
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  const categoryLabels = restaurant.categories
    .map((id) => CATEGORIES.find((c) => c.id === id)?.label)
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link
        href="/restaurants"
        className="text-sm font-bold text-brand hover:underline"
      >
        → رجوع للمطاعم
      </Link>

      <section
        className="mt-4 overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm"
      >
        <div
          className="grid h-40 place-items-center text-7xl sm:h-52 sm:text-8xl"
          style={{
            background: `linear-gradient(135deg, ${restaurant.accent}22, ${restaurant.accent}55)`,
          }}
        >
          {restaurant.coverEmoji}
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-stone-900">
                {restaurant.name}
              </h1>
              <p className="mt-1 text-sm text-stone-500">
                {restaurant.tagline}
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
              ★ {restaurant.rating}{" "}
              <span className="font-normal text-emerald-600">
                ({restaurant.reviews} تقييم)
              </span>
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-stone-600">
            <span className="rounded-full bg-stone-100 px-3 py-1.5">
              📍 {restaurant.commune}، {restaurant.city}
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1.5">
              🛵 {restaurant.deliveryMinutes[0]}–{restaurant.deliveryMinutes[1]}{" "}
              دقيقة
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1.5">
              🚚 التوصيل {formatDZD(restaurant.deliveryFee)}
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1.5">
              🧾 الحد الأدنى {formatDZD(restaurant.minOrder)}
            </span>
            {categoryLabels.map((label) => (
              <span
                key={label}
                className="rounded-full bg-orange-50 px-3 py-1.5 text-brand-dark"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-extrabold text-stone-900">
          القائمة
        </h2>
        <div className="mt-3">
          <MenuBrowser dishes={restaurant.menu} />
        </div>
      </section>
    </div>
  );
}
