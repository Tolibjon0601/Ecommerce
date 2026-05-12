import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Product } from '../types/product';

export interface WishlistItem {
  id: number;
  title: string;
  description: string;
  brand?: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  category: string;
  images: string[];
}

interface WishlistState {
  items: WishlistItem[];
  toggleItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  isSaved: (productId: number) => boolean;
}

const toWishlistItem = (product: Product): WishlistItem => ({
  id: product.id,
  title: product.title,
  description: product.description,
  brand: product.brand,
  thumbnail: product.thumbnail,
  price: product.price,
  discountPercentage: product.discountPercentage,
  rating: product.rating,
  stock: product.stock,
  category: product.category,
  images: product.images,
});

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (product) =>
        set((state) => {
          const exists = state.items.some((item) => item.id === product.id);
          return {
            items: exists
              ? state.items.filter((item) => item.id !== product.id)
              : [toWishlistItem(product), ...state.items],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),
      isSaved: (productId) => get().items.some((item) => item.id === productId),
    }),
    {
      name: 'ecommerce-wishlist',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
