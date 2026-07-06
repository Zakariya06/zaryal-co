'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Trash2, ArrowRight, ShoppingBag, Plus, Minus, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';

export default function SlideOutCart() {
  const router = useRouter();
  const isOpen = useCartStore((state) => state.isOpen);
  const cart = useCartStore((state) => state.cart);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  
  const couponCode = useCartStore((state) => state.couponCode);
  const discountPercentage = useCartStore((state) => state.discountPercentage);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);

  const subtotal = useCartStore((state) => state.getCartSubtotal());
  const discountAmount = useCartStore((state) => state.getDiscountAmount());
  const total = useCartStore((state) => state.getCartTotal());
  const cartCount = useCartStore((state) => state.getCartCount());

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 50;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;

    const success = applyCoupon(couponInput);
    if (success) {
      setCouponInput('');
    } else {
      setCouponError('Invalid promo code');
    }
  };

  const handleCheckout = () => {
    closeCart();
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Cart */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative bg-white dark:bg-neutral-900 w-full max-w-md h-full flex flex-col shadow-2xl border-l border-[var(--luxury-border)] z-10 text-primary"
          >
            {/* Header */}
            <div className="p-6 border-b border-[var(--luxury-border)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 stroke-[1.2]" />
                <span className="text-sm font-light text-serif tracking-widest uppercase">
                  Your Bag ({cartCount})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-1 hover:text-[var(--gold)] transition-colors focus:outline-none"
                aria-label="Close cart"
              >
                <X className="w-5 h-5 stroke-[1.2]" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 text-neutral-400">
                  <ShoppingBag className="w-12 h-12 stroke-[1] mb-4 text-neutral-300" />
                  <p className="text-sm font-light uppercase tracking-widest">Your bag is empty</p>
                  <button
                    onClick={() => {
                      closeCart();
                      router.push('/shop');
                    }}
                    className="mt-6 text-xs text-[var(--gold)] font-medium hover:underline uppercase tracking-widest"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`}
                    className="flex gap-4 pb-6 border-b border-neutral-100 dark:border-neutral-800/80"
                  >
                    {/* Image */}
                    <div
                      className="w-20 h-28 bg-neutral-100 dark:bg-neutral-950 flex-shrink-0 cursor-pointer"
                      onClick={() => {
                        closeCart();
                        router.push(`/product/${item.product.id}`);
                      }}
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Metadata & Operations */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4
                            className="text-xs font-light tracking-wide line-clamp-2 cursor-pointer hover:text-[var(--gold)] transition-colors"
                            onClick={() => {
                              closeCart();
                              router.push(`/product/${item.product.id}`);
                            }}
                          >
                            {item.product.name}
                          </h4>
                          <span className="text-xs font-semibold">${item.product.price}</span>
                        </div>
                        
                        <p className="text-[10px] text-neutral-400 mt-1 flex items-center gap-2">
                          <span>Color: {item.selectedColor}</span>
                          {item.selectedSize && <span>| Size: {item.selectedSize}</span>}
                        </p>
                      </div>

                      {/* Quantity Modifier */}
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center border border-neutral-200 dark:border-neutral-800">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedColor,
                                item.selectedSize,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-500"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5 stroke-[1.2]" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedColor,
                                item.selectedSize,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-500"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5 stroke-[1.2]" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id, item.selectedColor, item.selectedSize)}
                          className="text-neutral-400 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.2]" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[var(--luxury-border)] bg-neutral-50 dark:bg-neutral-900/50 flex flex-col gap-4">
                
                {/* Coupon form */}
                {!couponCode ? (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code (LUXURY10 / GOLD50)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-grow bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-3 py-2 text-[11px] focus:outline-none focus:border-[var(--gold)] placeholder:text-neutral-400 tracking-wider uppercase"
                    />
                    <button
                      type="submit"
                      className="border border-black dark:border-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-[10px] font-semibold tracking-widest uppercase px-4 py-2 transition-all duration-300"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="flex justify-between items-center bg-[var(--gold)]/10 border border-[var(--gold)]/20 px-3 py-2 text-xs">
                    <span className="flex items-center gap-1.5 text-[var(--gold)] font-medium tracking-wide uppercase">
                      <Tag className="w-3.5 h-3.5" /> Code: {couponCode} (-{discountPercentage}%)
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-[10px] uppercase font-bold text-neutral-400 hover:text-red-500 tracking-wider"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {couponError && <p className="text-[10px] text-red-500 uppercase tracking-widest font-semibold">{couponError}</p>}

                {/* Subtotals & calculations */}
                <div className="flex flex-col gap-2.5 text-xs border-b border-neutral-200 dark:border-neutral-800 pb-4">
                  <div className="flex justify-between">
                    <span className="font-light text-neutral-500">Subtotal</span>
                    <span className="font-semibold">${subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span className="font-light">Discount</span>
                      <span className="font-semibold">-${discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="font-light text-neutral-500">Shipping</span>
                    <span className="font-semibold">
                      {shipping === 0 ? 'Complementary' : `$${shipping}`}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-baseline py-2">
                  <span className="text-sm font-semibold uppercase tracking-widest">Total</span>
                  <span className="text-xl font-bold">${total}</span>
                </div>

                <p className="text-[9px] text-neutral-400 text-center font-light mt-1">
                  Shipping, taxes, and duties calculated at checkout.
                </p>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white text-xs font-semibold tracking-[0.2em] uppercase py-4 flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
