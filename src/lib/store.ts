"use client";

import { useSyncExternalStore } from "react";
import { findDish, getRestaurant } from "./data";
import { computeSubtotal, computeTotal, meetsMinimumOrder } from "./pricing";
import {
  addOrder,
  getServerSnapshot,
  getSnapshot,
  subscribe,
  updateCart,
} from "./storage";
import type { Order } from "./types";

interface OrderDetails {
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  paymentMethod: "cash" | "card";
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { cart, orders } = snapshot;

  const restaurant = cart.restaurantSlug
    ? getRestaurant(cart.restaurantSlug)
    : undefined;
  const subtotal = computeSubtotal(cart.lines);
  const deliveryFee = restaurant ? restaurant.deliveryFee : 0;
  const total = computeTotal(subtotal, deliveryFee, cart.lines.length > 0);
  const itemCount = cart.lines.reduce((sum, l) => sum + l.quantity, 0);

  function addDish(dishId: string): { ok: boolean; message?: string } {
    const found = findDish(dishId);
    if (!found) return { ok: false, message: "الطبق غير متوفر" };
    const { dish, restaurant: owner } = found;
    if (cart.restaurantSlug && cart.restaurantSlug !== owner.slug) {
      return {
        ok: false,
        message:
          "سلّتك فيها طلبات من مطعم آخر. كمّل الطلب أو امسح السلّة باش تبدّل المطعم.",
      };
    }
    updateCart((prev) => {
      const existing = prev.lines.find((l) => l.dishId === dishId);
      const lines = existing
        ? prev.lines.map((l) =>
            l.dishId === dishId ? { ...l, quantity: l.quantity + 1 } : l,
          )
        : [
            ...prev.lines,
            {
              dishId: dish.id,
              restaurantSlug: owner.slug,
              name: dish.name,
              price: dish.price,
              emoji: dish.emoji,
              quantity: 1,
            },
          ];
      return { lines, restaurantSlug: owner.slug };
    });
    return { ok: true };
  }

  function setQuantity(dishId: string, quantity: number) {
    updateCart((prev) => {
      const lines =
        quantity <= 0
          ? prev.lines.filter((l) => l.dishId !== dishId)
          : prev.lines.map((l) =>
              l.dishId === dishId ? { ...l, quantity } : l,
            );
      return { lines, restaurantSlug: lines.length ? prev.restaurantSlug : null };
    });
  }

  function clearCart() {
    updateCart(() => ({ lines: [], restaurantSlug: null }));
  }

  function placeOrder(details: OrderDetails): Order | { error: string } {
    if (!restaurant || cart.lines.length === 0) {
      return { error: "السلّة فارغة" };
    }
    if (!meetsMinimumOrder(subtotal, restaurant.minOrder)) {
      return {
        error: `الحد الأدنى للطلب في ${restaurant.name} هو ${restaurant.minOrder} دج`,
      };
    }
    const order: Order = {
      id: `MZ-${Date.now().toString(36).toUpperCase()}`,
      restaurantSlug: restaurant.slug,
      restaurantName: restaurant.name,
      customerName: details.customerName.trim(),
      phone: details.phone.trim(),
      city: details.city,
      address: details.address.trim(),
      notes: details.notes.trim(),
      paymentMethod: details.paymentMethod,
      lines: cart.lines,
      subtotal,
      deliveryFee,
      total,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    addOrder(order);
    clearCart();
    return order;
  }

  return {
    ready: snapshot.hydrated,
    lines: cart.lines,
    restaurantSlug: cart.restaurantSlug,
    orders,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    addDish,
    setQuantity,
    clearCart,
    placeOrder,
  };
}
