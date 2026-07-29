import React, { createContext, useContext, useState, useCallback } from "react";

export interface WishlistItem {
  id: number;
  name: string;
  brand: string;
  price: number;
  img: string;
  seats: number;
  trans: string;
  fuel: string;
  rating: number;
  reviews: number;
  category: string;
}

interface WishlistContextValue {
  items: WishlistItem[];
  addToWishlist: (car: WishlistItem) => void;
  removeFromWishlist: (id: number) => void;
  toggleWishlist: (car: WishlistItem) => void;
  isWishlisted: (id: number) => boolean;
  count: number;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);

  const addToWishlist = useCallback((car: WishlistItem) => {
    setItems(prev => {
      if (prev.find(i => i.id === car.id)) return prev;
      return [...prev, car];
    });
  }, []);

  const removeFromWishlist = useCallback((id: number) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const toggleWishlist = useCallback((car: WishlistItem) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === car.id);
      return exists ? prev.filter(i => i.id !== car.id) : [...prev, car];
    });
  }, []);

  const isWishlisted = useCallback((id: number) => {
    return items.some(i => i.id === id);
  }, [items]);

  const count = items.length;

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, toggleWishlist, isWishlisted, count }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
