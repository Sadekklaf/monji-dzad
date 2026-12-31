import { CartView } from "@/components/CartView";

export const metadata = {
  title: "السلّة | مونجي ديزاد",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-5 text-2xl font-black text-stone-900">سلّة الطلبات</h1>
      <CartView />
    </div>
  );
}
