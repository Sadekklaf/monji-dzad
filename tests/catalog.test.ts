import { describe, expect, it } from "vitest";
import { RESTAURANTS, findDish, getRestaurant } from "@/lib/data";
import { STATUS_FLOW, STATUS_META, formatDZD } from "@/lib/status";

describe("data catalog", () => {
  it("has restaurants with unique slugs", () => {
    const slugs = RESTAURANTS.map((r) => r.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(RESTAURANTS.length).toBeGreaterThan(0);
  });

  it("has unique dish ids across all restaurants", () => {
    const ids = RESTAURANTS.flatMap((r) => r.menu.map((d) => d.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("links every dish back to its restaurant", () => {
    for (const restaurant of RESTAURANTS) {
      for (const dish of restaurant.menu) {
        const found = findDish(dish.id);
        expect(found?.restaurant.slug).toBe(restaurant.slug);
        expect(found?.dish.price).toBe(dish.price);
      }
    }
  });

  it("returns undefined for an unknown slug or dish", () => {
    expect(getRestaurant("nope")).toBeUndefined();
    expect(findDish("nope")).toBeUndefined();
  });
});

describe("status metadata", () => {
  it("covers every status in the delivery flow", () => {
    for (const status of STATUS_FLOW) {
      expect(STATUS_META[status]).toBeDefined();
      expect(STATUS_META[status].label.length).toBeGreaterThan(0);
    }
  });
});

describe("formatDZD", () => {
  it("formats amounts with a space thousands separator and the dinar suffix", () => {
    expect(formatDZD(1600)).toBe("1 600 دج");
  });

  it("rounds fractional values", () => {
    expect(formatDZD(199.6)).toBe("200 دج");
  });
});
