import React, { createContext, useContext, useState, useCallback } from "react";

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

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    // Demo items pre-loaded
    { id: 7, name: "Toyota Fortuner", brand: "Toyota", type: "SUV", fuel: "Diesel", trans: "Automatic", seats: 5, price: 2499, img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=260&fit=crop&q=80", days: 3 },
    { id: 9, name: "Mercedes C-Class", brand: "Mercedes", type: "Sedan", fuel: "Petrol", trans: "Automatic", seats: 5, price: 3499, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=260&fit=crop&q=80", days: 2 },
    { id: 3, name: "BMW X5", brand: "BMW", type: "SUV", fuel: "Diesel", trans: "Automatic", seats: 5, price: 4999, img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=400&h=260&fit=crop&q=80", days: 4 },
  ]);

  const addToCart = useCallback((car: Omit<CartItem, "days">) => {
    setItems(prev => {
      if (prev.find(i => i.id === car.id)) return prev;
      return [...prev, { ...car, days: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateDays = useCallback((id: number, days: number) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, days: Math.max(1, days) } : i));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const total = items.reduce((sum, i) => sum + i.price * i.days, 0);
  const count = items.length;

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateDays, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
