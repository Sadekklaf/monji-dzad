import type { CartLine, CategoryId, Restaurant } from "./types";

export function computeSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function computeTotal(subtotal: number, deliveryFee: number, hasItems: boolean): number {
  return hasItems ? subtotal + deliveryFee : 0;
}

export function filterRestaurants(
  restaurants: Restaurant[],
  { category, query }: { category: CategoryId; query: string },
): Restaurant[] {
  const q = query.trim().toLowerCase();
  return restaurants.filter((r) => {
    const matchesCategory = category === "all" || r.categories.includes(category);
    const matchesQuery =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.city.toLowerCase().includes(q) ||
      r.commune.toLowerCase().includes(q) ||
      r.tagline.toLowerCase().includes(q) ||
      r.menu.some((d) => d.name.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });
}

export function meetsMinimumOrder(subtotal: number, minOrder: number): boolean {
  return subtotal >= minOrder;
}
