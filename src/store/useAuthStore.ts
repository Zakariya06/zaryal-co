import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from './useCartStore';

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface Address {
  id: string;
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'applepay';
  cardBrand?: string;
  last4?: string;
  expiryDate?: string;
  email?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}

interface AuthStore {
  user: UserProfile | null;
  orders: Order[];
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  login: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  addOrder: (orderItems: CartItem[], subtotal: number, discount: number, shipping: number, total: number, address: Address, method: string) => Order;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  addPaymentMethod: (payment: Omit<PaymentMethod, 'id'>) => void;
  deletePaymentMethod: (id: string) => void;
}

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    name: "Home Office",
    addressLine1: "15 Golden Gate Boulevard",
    addressLine2: "Penthouse Suite A",
    city: "San Francisco",
    state: "CA",
    postalCode: "94102",
    country: "United States",
    isDefault: true,
  }
];

const DEFAULT_PAYMENTS: PaymentMethod[] = [
  {
    id: "pay-1",
    type: "card",
    cardBrand: "Visa",
    last4: "4242",
    expiryDate: "12/28"
  }
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: {
        name: "Aurelia Vane",
        email: "aurelia@zaryal.co",
        phone: "+1 (555) 019-2831",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
      },
      orders: [],
      addresses: DEFAULT_ADDRESSES,
      paymentMethods: DEFAULT_PAYMENTS,
      login: (name, email) => {
        set({
          user: {
            name,
            email,
            phone: "",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop"
          }
        });
      },
      logout: () => {
        set({ user: null, orders: [], addresses: [], paymentMethods: [] });
      },
      updateProfile: (profile) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...profile } : null
        }));
      },
      addOrder: (items, subtotal, discount, shipping, total, address, method) => {
        const orderId = `ZCO-${Math.floor(100000 + Math.random() * 900000)}`;
        const date = new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
        const newOrder: Order = {
          id: orderId,
          date,
          items,
          subtotal,
          discount,
          shipping,
          total,
          shippingAddress: address,
          paymentMethod: method,
          status: 'Processing'
        };
        set((state) => ({
          orders: [newOrder, ...state.orders]
        }));
        return newOrder;
      },
      addAddress: (address) => {
        const newId = `addr-${Date.now()}`;
        const newAddress: Address = { ...address, id: newId };
        set((state) => {
          let updatedAddresses = [...state.addresses];
          if (newAddress.isDefault) {
            updatedAddresses = updatedAddresses.map(addr => ({ ...addr, isDefault: false }));
          }
          return { addresses: [...updatedAddresses, newAddress] };
        });
      },
      updateAddress: (id, updatedFields) => {
        set((state) => {
          let updatedAddresses = state.addresses.map(addr =>
            addr.id === id ? { ...addr, ...updatedFields } : addr
          );
          if (updatedFields.isDefault) {
            updatedAddresses = updatedAddresses.map(addr =>
              addr.id !== id ? { ...addr, isDefault: false } : addr
            );
          }
          return { addresses: updatedAddresses };
        });
      },
      deleteAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.filter(addr => addr.id !== id)
        }));
      },
      addPaymentMethod: (payment) => {
        const newId = `pay-${Date.now()}`;
        const newPayment: PaymentMethod = { ...payment, id: newId };
        set((state) => ({
          paymentMethods: [...state.paymentMethods, newPayment]
        }));
      },
      deletePaymentMethod: (id) => {
        set((state) => ({
          paymentMethods: state.paymentMethods.filter(pay => pay.id !== id)
        }));
      }
    }),
    {
      name: 'zaryal-auth-storage',
    }
  )
);
