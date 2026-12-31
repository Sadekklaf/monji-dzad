"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, RESTAURANTS } from "@/lib/data";
import { RestaurantCard } from "@/components/RestaurantCard";
import { filterRestaurants } from "@/lib/pricing";
import type { CategoryId } from "@/lib/types";

export function RestaurantsBrowser() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const q = searchParams.get("q") ?? "";

  const activeCategory = (CATEGORIES.find((c) => c.id === category)?.id ??
    "all") as CategoryId;
  const query = q.trim();

  const filtered = filterRestaurants(RESTAURANTS, {
    category: activeCategory,
    query,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-black text-stone-900">المطاعم</h1>
      <p className="mt-1 text-sm text-stone-500">
        {filtered.length} مطعم متوفر
        {query ? ` للبحث عن «${query}»` : ""}
      </p>

      <form className="mt-5 flex max-w-lg gap-2">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="اسم مطعم ولا طبق…"
          className="min-w-0 flex-1 rounded-full border border-orange-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand"
        />
        {activeCategory !== "all" && (
          <input type="hidden" name="category" value={activeCategory} />
        )}
        <button
          type="submit"
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          قلّب
        </button>
      </form>

      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          const params = new URLSearchParams();
          if (cat.id !== "all") params.set("category", cat.id);
          if (query) params.set("q", query);
          const href = params.toString()
            ? `/restaurants/?${params.toString()}`
            : "/restaurants/";
          return (
            <Link
              key={cat.id}
              href={href}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
                active
                  ? "border-brand bg-brand text-white"
                  : "border-orange-100 bg-white text-stone-600 hover:border-brand/40"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-orange-200 bg-white p-10 text-center">
          <div className="text-5xl">🍽️</div>
          <h2 className="mt-3 font-bold text-stone-800">ما لقيناش نتائج</h2>
          <p className="mt-1 text-sm text-stone-500">
            جرب كلمة أخرى ولا شوف كل المطاعم.
          </p>
          <Link
            href="/restaurants/"
            className="mt-4 inline-block rounded-full bg-brand px-5 py-2 text-sm font-bold text-white"
          >
            شوف الكل
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RestaurantCard key={r.slug} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
}
