import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistStore {
  wishlist: string[]; // List of product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishlist: [],
      toggleWishlist: (productId) => {
        set((state) => {
          const exists = state.wishlist.includes(productId);
          if (exists) {
            return { wishlist: state.wishlist.filter((id) => id !== productId) };
          } else {
            return { wishlist: [...state.wishlist, productId] };
          }
        });
      },
      isInWishlist: (productId) => {
        return get().wishlist.includes(productId);
      },
      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: 'zaryal-wishlist-storage',
    }
  )
);
