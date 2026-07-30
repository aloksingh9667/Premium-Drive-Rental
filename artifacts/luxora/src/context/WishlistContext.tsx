import React, { createContext, useContext, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useListWishlist,
  useAddToWishlist,
  useRemoveFromWishlist,
  getListWishlistQueryKey,
} from "@workspace/api-client-react";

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
  isLoading: boolean;
  addToWishlist: (car: WishlistItem) => void;
  removeFromWishlist: (id: number) => void;
  toggleWishlist: (car: WishlistItem) => void;
  /** Check if a car id is wishlisted */
  isWishlisted: (id: number) => boolean;
  /** Alias for isWishlisted — used by car detail page */
  isInWishlist: (id: number) => boolean;
  count: number;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=260&fit=crop&q=80";

function mapApiItem(w: any): WishlistItem | null {
  const car = w?.car;
  if (!car) return null;
  return {
    id: car.id,
    name: car.name ?? "Unknown",
    brand: car.brand ?? "Unknown",
    price: Number(car.pricePerDay ?? 0),
    img: car.images?.[0] ?? FALLBACK_IMG,
    seats: car.seats ?? 5,
    trans: car.transmission ?? "Automatic",
    fuel: car.fuelType ?? "Petrol",
    rating: Number(car.rating ?? 4.5),
    reviews: car.reviewCount ?? 0,
    category: car.category ?? "Sedan",
  };
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const { data: apiItems = [], isLoading } = useListWishlist();

  const items: WishlistItem[] = (apiItems as any[])
    .map(mapApiItem)
    .filter(Boolean) as WishlistItem[];

  const addMutation = useAddToWishlist();
  const removeMutation = useRemoveFromWishlist();

  const invalidate = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: getListWishlistQueryKey() });
  }, [queryClient]);

  const addToWishlist = useCallback(
    (car: WishlistItem) => {
      addMutation.mutate({ carId: car.id }, { onSuccess: invalidate, onError: invalidate });
    },
    [addMutation, invalidate]
  );

  const removeFromWishlist = useCallback(
    (id: number) => {
      removeMutation.mutate({ carId: id }, { onSuccess: invalidate, onError: invalidate });
    },
    [removeMutation, invalidate]
  );

  const toggleWishlist = useCallback(
    (car: WishlistItem) => {
      const inList = items.some((i) => i.id === car.id);
      if (inList) {
        removeFromWishlist(car.id);
      } else {
        addToWishlist(car);
      }
    },
    [items, addToWishlist, removeFromWishlist]
  );

  const isWishlisted = useCallback(
    (id: number) => items.some((i) => i.id === id),
    [items]
  );

  return (
    <WishlistContext.Provider
      value={{
        items,
        isLoading,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isWishlisted,
        isInWishlist: isWishlisted,
        count: items.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
