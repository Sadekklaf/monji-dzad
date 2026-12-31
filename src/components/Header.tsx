"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "@/lib/data";
import { useCart } from "@/lib/store";
import { usePwa } from "@/components/PwaProvider";

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { canInstall, installed, install } = usePwa();

  const links = [
    { href: "/", label: "الرئيسية" },
    { href: "/restaurants", label: "المطاعم" },
    { href: "/orders", label: "طلباتي" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-xl shadow-sm">
            🛵
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-brand-dark">
              مونجي <span className="text-brand">ديزاد</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-wider text-stone-400">
              {BRAND.latin.toUpperCase()}
            </span>
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-1 text-sm font-semibold">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-2 transition ${
                  active
                    ? "bg-orange-50 text-brand-dark"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1" />

        {canInstall && (
          <button
            type="button"
            onClick={install}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-orange-50 px-3 py-2 text-xs font-bold text-brand-dark transition hover:bg-orange-100"
            title="ثبّت التطبيق على جهازك"
          >
            <span>⬇️</span>
            <span className="hidden md:inline">ثبّت التطبيق</span>
          </button>
        )}
        {installed && (
          <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 sm:inline-flex">
            ✓ التطبيق مثبّت
          </span>
        )}

        <Link
          href="/cart"
          className="relative inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
        >
          <span>🛒</span>
          <span className="hidden sm:inline">السلّة</span>
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -left-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-stone-900 px-1 text-[11px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
