import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/data/products';

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize?: string;
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  isOpen: boolean;
  couponCode: string | null;
  discountPercentage: number;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, color: string, size?: string, quantity?: number) => void;
  removeItem: (productId: string, color: string, size?: string) => void;
  updateQuantity: (productId: string, color: string, size: string | undefined, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  getCartSubtotal: () => number;
  getDiscountAmount: () => number;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      isOpen: false,
      couponCode: null,
      discountPercentage: 0,
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      addItem: (product, color, size, quantity = 1) => {
        set((state) => {
          const existingItemIndex = state.cart.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.selectedColor === color &&
              item.selectedSize === size
          );

          if (existingItemIndex > -1) {
            const updatedCart = [...state.cart];
            updatedCart[existingItemIndex].quantity += quantity;
            return { cart: updatedCart, isOpen: true };
          } else {
            return {
              cart: [...state.cart, { product, selectedColor: color, selectedSize: size, quantity }],
              isOpen: true,
            };
          }
        });
      },
      removeItem: (productId, color, size) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(
                item.product.id === productId &&
                item.selectedColor === color &&
                item.selectedSize === size
              )
          ),
        }));
      },
      updateQuantity: (productId, color, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, color, size);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
              ? { ...item, quantity }
              : item
          ),
        }));
      },
      applyCoupon: (code) => {
        const uppercaseCode = code.toUpperCase();
        if (uppercaseCode === 'LUXURY10') {
          set({ couponCode: 'LUXURY10', discountPercentage: 10 });
          return true;
        } else if (uppercaseCode === 'WELCOME20') {
          set({ couponCode: 'WELCOME20', discountPercentage: 20 });
          return true;
        } else if (uppercaseCode === 'GOLD50') {
          set({ couponCode: 'GOLD50', discountPercentage: 50 });
          return true;
        }
        return false;
      },
      removeCoupon: () => set({ couponCode: null, discountPercentage: 0 }),
      clearCart: () => set({ cart: [], couponCode: null, discountPercentage: 0 }),
      getCartSubtotal: () => {
        return get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },
      getDiscountAmount: () => {
        const subtotal = get().getCartSubtotal();
        return (subtotal * get().discountPercentage) / 100;
      },
      getCartTotal: () => {
        const subtotal = get().getCartSubtotal();
        const discount = get().getDiscountAmount();
        // Free shipping over $500, otherwise $50 flat luxury shipping
        const shipping = subtotal > 500 || subtotal === 0 ? 0 : 50;
        return subtotal - discount + shipping;
      },
      getCartCount: () => {
        return get().cart.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'zaryal-cart-storage',
      partialize: (state) => ({
        cart: state.cart,
        couponCode: state.couponCode,
        discountPercentage: state.discountPercentage,
      }),
    }
  )
);
