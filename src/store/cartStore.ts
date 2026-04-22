import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getDiscountedPrice } from '../lib/format';
import { Product } from '../types/product';

export interface CartItem {
  id: number;
  title: string;
  brand?: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
  quantity: number;
  stock: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (productId: number) => number;
}

const toCartItem = (product: Product): CartItem => ({
  id: product.id,
  title: product.title,
  brand: product.brand,
  thumbnail: product.thumbnail,
  price: product.price,
  discountPercentage: product.discountPercentage,
  quantity: 1,
  stock: product.stock,
});

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id);

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + 1, item.stock),
                    }
                  : item,
              ),
            };
          }

          return {
            items: [...state.items, toCartItem(product)],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === productId
                ? {
                    ...item,
                    quantity: Math.max(1, Math.min(quantity, item.stock)),
                  }
                : item,
            )
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      getItemQuantity: (productId) => get().items.find((item) => item.id === productId)?.quantity ?? 0,
    }),
    {
      name: 'uzum-style-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectCartCount = (state: CartState) =>
  state.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartSubtotal = (state: CartState) =>
  state.items.reduce(
    (total, item) => total + getDiscountedPrice(item.price, item.discountPercentage) * item.quantity,
    0,
  );
