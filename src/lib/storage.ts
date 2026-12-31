import type { CartLine, Order } from "./types";

const CART_KEY = "monji_dzad_cart_v1";
const ORDERS_KEY = "monji_dzad_orders_v1";

export interface CartState {
  lines: CartLine[];
  restaurantSlug: string | null;
}

export interface StoreSnapshot {
  hydrated: boolean;
  cart: CartState;
  orders: Order[];
}

const EMPTY_SNAPSHOT: StoreSnapshot = {
  hydrated: false,
  cart: { lines: [], restaurantSlug: null },
  orders: [],
};

function readCart(): CartState {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return { lines: [], restaurantSlug: null };
    const parsed = JSON.parse(raw) as Partial<CartState>;
    if (!Array.isArray(parsed.lines)) return { lines: [], restaurantSlug: null };
    return {
      lines: parsed.lines.filter(
        (l): l is CartLine =>
          typeof l?.dishId === "string" &&
          typeof l?.price === "number" &&
          typeof l?.quantity === "number" &&
          l.quantity > 0,
      ),
      restaurantSlug:
        typeof parsed.restaurantSlug === "string" ? parsed.restaurantSlug : null,
    };
  } catch {
    return { lines: [], restaurantSlug: null };
  }
}

function readOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

let snapshot: StoreSnapshot = EMPTY_SNAPSHOT;
const listeners = new Set<() => void>();

function emit(next: StoreSnapshot) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function ensureHydrated() {
  if (snapshot.hydrated || typeof window === "undefined") return;
  emit({ hydrated: true, cart: readCart(), orders: readOrders() });
}

function persistCart(cart: CartState) {
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    /* storage unavailable (private mode / quota) */
  }
}

function persistOrders(orders: Order[]) {
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    /* storage unavailable (private mode / quota) */
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  ensureHydrated();
  return () => listeners.delete(listener);
}

export function getSnapshot(): StoreSnapshot {
  ensureHydrated();
  return snapshot;
}

export function getServerSnapshot(): StoreSnapshot {
  return EMPTY_SNAPSHOT;
}

export function updateCart(updater: (cart: CartState) => CartState) {
  ensureHydrated();
  const cart = updater(snapshot.cart);
  persistCart(cart);
  emit({ ...snapshot, cart });
}

export function addOrder(order: Order) {
  ensureHydrated();
  const orders = [order, ...snapshot.orders];
  persistOrders(orders);
  emit({ ...snapshot, orders });
}
