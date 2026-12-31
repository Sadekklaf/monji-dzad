import { describe, expect, it } from "vitest";
import { RESTAURANTS } from "@/lib/data";
import {
  computeSubtotal,
  computeTotal,
  filterRestaurants,
  meetsMinimumOrder,
} from "@/lib/pricing";
import type { CartLine } from "@/lib/types";

const lines: CartLine[] = [
  { dishId: "a", restaurantSlug: "r", name: "طبق", price: 650, emoji: "🌯", quantity: 2 },
  { dishId: "b", restaurantSlug: "r", name: "مشروب", price: 300, emoji: "🍹", quantity: 1 },
];

describe("computeSubtotal", () => {
  it("computes the sum of price * quantity", () => {
    expect(computeSubtotal(lines)).toBe(1600);
  });

  it("returns 0 for an empty cart", () => {
    expect(computeSubtotal([])).toBe(0);
  });
});

describe("computeTotal", () => {
  it("adds the delivery fee for a non-empty cart", () => {
    expect(computeTotal(1600, 200, true)).toBe(1800);
  });

  it("ignores the delivery fee for an empty cart", () => {
    expect(computeTotal(0, 200, false)).toBe(0);
  });
});

describe("meetsMinimumOrder", () => {
  it("accepts a subtotal equal to the minimum", () => {
    expect(meetsMinimumOrder(600, 600)).toBe(true);
  });

  it("rejects a subtotal below the minimum", () => {
    expect(meetsMinimumOrder(599, 600)).toBe(false);
  });
});

describe("filterRestaurants", () => {
  it("returns all restaurants for category 'all' and empty query", () => {
    expect(filterRestaurants(RESTAURANTS, { category: "all", query: "" })).toHaveLength(
      RESTAURANTS.length,
    );
  });

  it("narrows by category", () => {
    const result = filterRestaurants(RESTAURANTS, { category: "pizza", query: "" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((r) => r.categories.includes("pizza"))).toBe(true);
  });

  it("matches a dish name in the search query", () => {
    const result = filterRestaurants(RESTAURANTS, { category: "all", query: "كسكس" });
    expect(result.some((r) => r.slug === "kouskous-el-oum")).toBe(true);
  });

  it("returns an empty list for an unknown query", () => {
    expect(filterRestaurants(RESTAURANTS, { category: "all", query: "zzz" })).toHaveLength(0);
  });
});
