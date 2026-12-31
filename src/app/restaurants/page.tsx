import { Suspense } from "react";
import { RestaurantsBrowser } from "@/components/RestaurantsBrowser";

export const metadata = {
  title: "المطاعم | مونجي ديزاد",
};

export default function RestaurantsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-20 text-center text-sm text-stone-400">
          جاري تحميل المطاعم…
        </div>
      }
    >
      <RestaurantsBrowser searchParams={searchParams} />
    </Suspense>
  );
}
