import Link from "next/link";
import { BRAND, CATEGORIES, RESTAURANTS } from "@/lib/data";
import { RestaurantCard } from "@/components/RestaurantCard";

export default function Home() {
  const popular = RESTAURANTS.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-l from-brand to-brand-dark text-white">
        <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
            🇩🇿 توصيل في الجزائر
          </span>
          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
            ماكلة بَنينة،
            <br />
            توصلك حتى باب الدار
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/85 sm:text-base">
            اطلب من أحسن المطاعم في مدينتك: شاورما، بيتزا، كسكس و حلويات… و تابع
            طلبك خطوة بخطوة.
          </p>

          <form action="/restaurants" className="mt-6 flex max-w-md gap-2">
            <input
              type="text"
              name="q"
              placeholder="قلّب على مطعم ولا طبق…"
              className="min-w-0 flex-1 rounded-full bg-white px-4 py-3 text-sm text-stone-800 outline-none placeholder:text-stone-400"
            />
            <button
              type="submit"
              className="rounded-full bg-stone-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-stone-800"
            >
              قلّب
            </button>
          </form>

          <span className="pointer-events-none absolute -bottom-6 -left-6 text-[140px] opacity-20 sm:text-[200px]">
            🍕
          </span>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-extrabold text-stone-900">
            شنو راك تحب اليوم؟
          </h2>
          <Link
            href="/restaurants"
            className="text-sm font-bold text-brand hover:underline"
          >
            الكل ←
          </Link>
        </div>
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
            <Link
              key={cat.id}
              href={`/restaurants?category=${cat.id}`}
              className="flex shrink-0 flex-col items-center gap-1.5 rounded-2xl border border-orange-100 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-3xl">{cat.emoji}</span>
              <span className="text-xs font-bold text-stone-700">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-extrabold text-stone-900">
            مطاعم مشهورة
          </h2>
          <Link
            href="/restaurants"
            className="text-sm font-bold text-brand hover:underline"
          >
            شوف كل المطاعم ←
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((r) => (
            <RestaurantCard key={r.slug} restaurant={r} />
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 rounded-3xl border border-orange-100 bg-white p-6 sm:grid-cols-3">
        {[
          {
            emoji: "📍",
            title: "اختار عنوانك",
            text: "حدّد مدينتك و الحي باش نورّوك المطاعم القريبة.",
          },
          {
            emoji: "🛒",
            title: "عمّر سلّتك",
            text: "اختار الأطباق اللي تعجبك و زيد الكمية.",
          },
          {
            emoji: "🛵",
            title: "تابع الساعي",
            text: "من التحضير حتى التوصيل، راقب طلبك لحظة بلحظة.",
          },
        ].map((s) => (
          <div key={s.title}>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-50 text-2xl">
              {s.emoji}
            </span>
            <h3 className="mt-3 font-bold text-stone-900">{s.title}</h3>
            <p className="mt-1 text-sm leading-6 text-stone-500">{s.text}</p>
          </div>
        ))}
      </section>

      <div className="mt-8 text-center text-xs text-stone-400">
        {BRAND.name} — {BRAND.slogan}
      </div>
    </div>
  );
}
