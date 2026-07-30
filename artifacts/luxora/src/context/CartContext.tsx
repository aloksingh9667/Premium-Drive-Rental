import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

export interface CartItem {
  id: number;
  name: string;
  brand: string;
  type: string;
  fuel: string;
  trans: string;
  seats: number;
  price: number;
  img: string;
  days: number;
}

interface CartContextValue {
  items: CartItem[];
  addToCart: (car: Omit<CartItem, "days">) => void;
  removeFromCart: (id: number) => void;
  updateDays: (id: number, days: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
}

const STORAGE_KEY = "luxora_cart_v2";

function loadFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

function saveToStorage(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // quota or unavailable — fail silently
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadFromStorage());

  // Persist to localStorage on every change
  useEffect(() => {
    saveToStorage(items);
  }, [items]);

  const addToCart = useCallback((car: Omit<CartItem, "days">) => {
    setItems((prev) => {
      if (prev.find((i) => i.id === car.id)) return prev;
      return [...prev, { ...car, days: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateDays = useCallback((id: number, days: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, days: Math.max(1, days) } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const total = items.reduce((sum, i) => sum + i.price * i.days, 0);
  const count = items.length;

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateDays, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
