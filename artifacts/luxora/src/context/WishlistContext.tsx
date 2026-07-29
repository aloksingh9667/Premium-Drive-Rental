import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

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

const STORAGE_KEY = "luxora_wishlist";

function loadFromStorage(): WishlistItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as WishlistItem[];
  } catch {
    return [];
  }
}

function saveToStorage(items: WishlistItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage quota exceeded or unavailable — fail silently
  }
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>(() => loadFromStorage());

  // Persist to localStorage whenever items change
  useEffect(() => {
    saveToStorage(items);
  }, [items]);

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

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, toggleWishlist, isWishlisted, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
