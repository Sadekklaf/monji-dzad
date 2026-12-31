import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[50vh] max-w-md place-items-center px-4 text-center">
      <div>
        <div className="text-6xl">🍽️</div>
        <h1 className="mt-4 text-2xl font-black text-stone-900">
          الصفحة ما لقيناهاش
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          يمكن المطعم تبدّل ولا الرابط غلط.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          رجع للرئيسية
        </Link>
      </div>
    </div>
  );
}
