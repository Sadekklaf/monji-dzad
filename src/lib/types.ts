export type CategoryId =
  | "all"
  | "pizza"
  | "burger"
  | "sandwich"
  | "tajine"
  | "grill"
  | "dessert"
  | "drink";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategoryId;
  emoji: string;
  popular?: boolean;
}

export interface Restaurant {
  slug: string;
  name: string;
  tagline: string;
  city: string;
  commune: string;
  rating: number;
  reviews: number;
  deliveryFee: number;
  deliveryMinutes: [number, number];
  minOrder: number;
  categories: CategoryId[];
  coverEmoji: string;
  accent: string;
  menu: Dish[];
}

export interface CartLine {
  dishId: string;
  restaurantSlug: string;
  name: string;
  price: number;
  emoji: string;
  quantity: number;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "on_the_way"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  restaurantSlug: string;
  restaurantName: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  paymentMethod: "cash" | "card";
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}
