'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Check, CreditCard, ShoppingBag, Truck, MapPin, 
  ArrowLeft, ArrowRight, ShieldCheck, Tag 
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function Checkout() {
  const router = useRouter();
  
  // Stores
  const cart = useCartStore((state) => state.cart);
  const subtotal = useCartStore((state) => state.getCartSubtotal());
  const discount = useCartStore((state) => state.getDiscountAmount());
  const total = useCartStore((state) => state.getCartTotal());
  const couponCode = useCartStore((state) => state.couponCode);
  const clearCart = useCartStore((state) => state.clearCart);

  const addresses = useAuthStore((state) => state.addresses);
  const addOrder = useAuthStore((state) => state.addOrder);
  const defaultAddress = addresses.find(addr => addr.isDefault) || addresses[0];

  // Steps
  // 1: Shipping Address, 2: Delivery Method, 3: Payment, 4: Review, 5: Confirmation
  const [step, setStep] = useState(1);
  const [orderResultId, setOrderResultId] = useState('');

  // Shipping Form State
  const [shippingForm, setShippingForm] = useState({
    name: defaultAddress?.name || '',
    addressLine1: defaultAddress?.addressLine1 || '',
    addressLine2: defaultAddress?.addressLine2 || '',
    city: defaultAddress?.city || '',
    state: defaultAddress?.state || '',
    postalCode: defaultAddress?.postalCode || '',
    country: defaultAddress?.country || 'United States',
    phone: '+1 (555) 019-2831'
  });

  // Delivery Method State
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express' | 'nextday'>('standard');

  // Payment Form State
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardName: defaultAddress?.name || '',
    expiry: '',
    cvc: ''
  });
  const [paymentType, setPaymentType] = useState<'card' | 'paypal' | 'applepay'>('card');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const shippingCost = () => {
    if (deliveryMethod === 'standard') {
      return subtotal > 500 ? 0 : 50;
    }
    if (deliveryMethod === 'express') return 75;
    return 100; // nextday
  };

  const finalTotal = subtotal - discount + shippingCost();

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};
    if (!shippingForm.name) newErrors.name = 'Name is required';
    if (!shippingForm.addressLine1) newErrors.addressLine1 = 'Address is required';
    if (!shippingForm.city) newErrors.city = 'City is required';
    if (!shippingForm.state) newErrors.state = 'State is required';
    if (!shippingForm.postalCode) newErrors.postalCode = 'Postal code is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setStep(2);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentType !== 'card') {
      setStep(4);
      return;
    }

    const newErrors: { [key: string]: string } = {};
    if (!paymentForm.cardNumber || paymentForm.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Valid card number is required';
    }
    if (!paymentForm.cardName) newErrors.cardName = 'Name on card is required';
    if (!paymentForm.expiry || !paymentForm.expiry.includes('/')) {
      newErrors.expiry = 'Expiration (MM/YY) is required';
    }
    if (!paymentForm.cvc || paymentForm.cvc.length < 3) {
      newErrors.cvc = 'CVC is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setStep(4);
    }
  };

  const handlePlaceOrder = () => {
    // Construct address object
    const finalAddress = {
      id: `addr-${Date.now()}`,
      name: shippingForm.name,
      addressLine1: shippingForm.addressLine1,
      addressLine2: shippingForm.addressLine2,
      city: shippingForm.city,
      state: shippingForm.state,
      postalCode: shippingForm.postalCode,
      country: shippingForm.country,
      isDefault: false
    };

    const methodLabel = paymentType === 'card' 
      ? `Credit Card (...${paymentForm.cardNumber.slice(-4)})` 
      : paymentType === 'applepay' 
      ? 'Apple Pay' 
      : 'PayPal';

    // Call addOrder store action
    const newOrder = addOrder(
      cart,
      subtotal,
      discount,
      shippingCost(),
      finalTotal,
      finalAddress,
      methodLabel
    );

    setOrderResultId(newOrder.id);
    clearCart();
    setStep(5);
  };

  // Card number input spacing formatter
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = value.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setPaymentForm({ ...paymentForm, cardNumber: parts.join(' ') });
    } else {
      setPaymentForm({ ...paymentForm, cardNumber: value });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^0-9]/gi, '');
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }
    setPaymentForm({ ...paymentForm, expiry: value.slice(0, 5) });
  };

  if (cart.length === 0 && step < 5) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-white dark:bg-neutral-900 text-primary">
        <ShoppingBag className="w-12 h-12 stroke-[1] text-neutral-300 mb-4" />
        <h2 className="text-xl font-light text-serif tracking-wider uppercase">Your shopping bag is empty</h2>
        <button
          onClick={() => router.push('/shop')}
          className="mt-6 bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors duration-500 text-primary py-12 md:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Checkout Header Progress Bar */}
        {step < 5 && (
          <div className="max-w-3xl mx-auto mb-16">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              {[
                { s: 1, l: 'Shipping' },
                { s: 2, l: 'Delivery' },
                { s: 3, l: 'Payment' },
                { s: 4, l: 'Review' }
              ].map((stepObj) => (
                <button 
                  key={stepObj.s}
                  disabled={stepObj.s > step}
                  onClick={() => setStep(stepObj.s)}
                  className={`pb-2 border-b-2 transition-all uppercase whitespace-nowrap focus:outline-none ${
                    step === stepObj.s 
                      ? 'border-[var(--gold)] text-primary font-semibold' 
                      : step > stepObj.s
                      ? 'border-black dark:border-white text-primary'
                      : 'border-transparent text-neutral-300 dark:text-neutral-700'
                  }`}
                >
                  {stepObj.s}. {stepObj.l}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2-Column Split: Form Wizard + Cart Summary */}
        {step < 5 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Step Panels (8 Columns) */}
            <div className="lg:col-span-8 bg-neutral-50 dark:bg-neutral-950/50 border border-[var(--luxury-border)] p-6 md:p-10">
              
              {/* STEP 1: SHIPPING ADDRESS */}
              {step === 1 && (
                <form onSubmit={handleShippingSubmit} className="flex flex-col gap-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-400">Step 1 of 4</span>
                    <h2 className="text-2xl font-light text-serif tracking-wide mt-2">Shipping Information</h2>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Recipient Full Name *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.name}
                      onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] placeholder:text-neutral-400"
                      placeholder="Jane Doe"
                    />
                    {errors.name && <p className="text-[9px] text-red-500 uppercase tracking-widest font-bold">{errors.name}</p>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Address Line 1 *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.addressLine1}
                      onChange={(e) => setShippingForm({ ...shippingForm, addressLine1: e.target.value })}
                      className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                      placeholder="123 Luxury Avenue"
                    />
                    {errors.addressLine1 && <p className="text-[9px] text-red-500 uppercase tracking-widest font-bold">{errors.addressLine1}</p>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Address Line 2 (Optional)</label>
                    <input
                      type="text"
                      value={shippingForm.addressLine2}
                      onChange={(e) => setShippingForm({ ...shippingForm, addressLine2: e.target.value })}
                      className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                      placeholder="Apt, Suite, Room #"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">City *</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">State / Prov *</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.state}
                        onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                        className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Postal Code *</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.postalCode}
                        onChange={(e) => setShippingForm({ ...shippingForm, postalCode: e.target.value })}
                        className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] animate-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Country *</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.country}
                        onChange={(e) => setShippingForm({ ...shippingForm, country: e.target.value })}
                        className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={shippingForm.phone}
                        onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                        className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white text-xs font-semibold tracking-widest uppercase py-4 mt-6 flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    Continue to Delivery <ArrowRight className="w-4 h-4 stroke-[1.2]" />
                  </button>
                </form>
              )}

              {/* STEP 2: DELIVERY METHOD */}
              {step === 2 && (
                <div className="flex flex-col gap-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-400">Step 2 of 4</span>
                    <h2 className="text-2xl font-light text-serif tracking-wide mt-2">Delivery Methods</h2>
                  </div>

                  <div className="flex flex-col gap-4">
                    {[
                      { id: 'standard', title: 'Complementary Courier', desc: 'Arrives in 3–5 business days.', price: subtotal > 500 ? 0 : 50 },
                      { id: 'express', title: 'Express Delivery', desc: 'Arrives in 2 business days via air.', price: 75 },
                      { id: 'nextday', title: 'Next-Day Priority', desc: 'Guaranteed delivery next afternoon.', price: 100 }
                    ].map((method) => (
                      <div 
                        key={method.id}
                        onClick={() => setDeliveryMethod(method.id as any)}
                        className={`border p-5 flex items-center justify-between cursor-pointer transition-all ${
                          deliveryMethod === method.id 
                            ? 'border-black dark:border-white bg-white dark:bg-neutral-900 shadow-sm' 
                            : 'border-[var(--luxury-border)] hover:bg-neutral-100/50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="radio"
                            checked={deliveryMethod === method.id}
                            onChange={() => setDeliveryMethod(method.id as any)}
                            className="accent-[var(--gold)] w-4 h-4"
                          />
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">{method.title}</h4>
                            <p className="text-xs text-neutral-400 font-light mt-0.5">{method.desc}</p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold">
                          {method.price === 0 ? 'Complementary' : `$${method.price}`}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setStep(1)}
                      className="border border-neutral-200 dark:border-neutral-800 text-primary px-6 py-3.5 text-xs font-semibold tracking-widest uppercase hover:bg-neutral-100 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 stroke-[1.2]" /> Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all flex items-center gap-2"
                    >
                      Continue to Payment <ArrowRight className="w-3.5 h-3.5 stroke-[1.2]" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: MOCK PAYMENT METHOD */}
              {step === 3 && (
                <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-400">Step 3 of 4</span>
                    <h2 className="text-2xl font-light text-serif tracking-wide mt-2">Secure Payment</h2>
                  </div>

                  {/* Payment logos row */}
                  <div className="grid grid-cols-3 gap-3 border-b border-[var(--luxury-border)] pb-6 mb-4">
                    {[
                      { id: 'card', label: 'Credit Card', logo: <CreditCard className="w-4 h-4 stroke-[1.2]" /> },
                      { id: 'paypal', label: 'PayPal', logo: <span className="font-bold font-mono tracking-tighter text-blue-800">PP</span> },
                      { id: 'applepay', label: 'Apple Pay', logo: <span className="font-semibold tracking-wide"> Pay</span> }
                    ].map((type) => (
                      <button
                        type="button"
                        key={type.id}
                        onClick={() => setPaymentType(type.id as any)}
                        className={`border p-4 flex flex-col items-center gap-2 justify-center transition-all ${
                          paymentType === type.id 
                            ? 'border-black dark:border-white bg-white dark:bg-neutral-900 shadow-sm' 
                            : 'border-[var(--luxury-border)] hover:bg-neutral-100/50'
                        }`}
                      >
                        {type.logo}
                        <span className="text-[9px] uppercase tracking-wider text-neutral-400">{type.label}</span>
                      </button>
                    ))}
                  </div>

                  {paymentType === 'card' ? (
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Cardholder Name *</label>
                        <input
                          type="text"
                          required
                          value={paymentForm.cardName}
                          onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                          className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)]"
                          placeholder="Name as it appears on card"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Card Number *</label>
                        <input
                          type="text"
                          required
                          value={paymentForm.cardNumber}
                          onChange={handleCardNumberChange}
                          maxLength={19}
                          className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] font-mono"
                          placeholder="0000 0000 0000 0000"
                        />
                        {errors.cardNumber && <p className="text-[9px] text-red-500 uppercase tracking-widest font-bold">{errors.cardNumber}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Expiration Date *</label>
                          <input
                            type="text"
                            required
                            placeholder="MM/YY"
                            maxLength={5}
                            value={paymentForm.expiry}
                            onChange={handleExpiryChange}
                            className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] font-mono"
                          />
                          {errors.expiry && <p className="text-[9px] text-red-500 uppercase tracking-widest font-bold">{errors.expiry}</p>}
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Security Code (CVC) *</label>
                          <input
                            type="password"
                            required
                            placeholder="000"
                            maxLength={4}
                            value={paymentForm.cvc}
                            onChange={(e) => setPaymentForm({ ...paymentForm, cvc: e.target.value.replace(/[^0-9]/gi, '') })}
                            className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] font-mono"
                          />
                          {errors.cvc && <p className="text-[9px] text-red-500 uppercase tracking-widest font-bold">{errors.cvc}</p>}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-8 text-center text-xs text-neutral-500 font-light bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] border-dashed">
                      You will be redirected to complete your secure payment via {paymentType === 'applepay' ? 'Apple Pay' : 'PayPal'} in the next step.
                    </div>
                  )}

                  <div className="flex justify-between mt-8">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="border border-neutral-200 dark:border-neutral-800 text-primary px-6 py-3.5 text-xs font-semibold tracking-widest uppercase hover:bg-neutral-100 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 stroke-[1.2]" /> Back
                    </button>
                    <button
                      type="submit"
                      className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all flex items-center gap-2"
                    >
                      Review Order <ArrowRight className="w-3.5 h-3.5 stroke-[1.2]" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 4: ORDER REVIEW */}
              {step === 4 && (
                <div className="flex flex-col gap-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-400">Step 4 of 4</span>
                    <h2 className="text-2xl font-light text-serif tracking-wide mt-2">Order Review</h2>
                  </div>

                  {/* Shipping info review */}
                  <div className="border border-[var(--luxury-border)] bg-white dark:bg-neutral-900 p-5 flex flex-col gap-3 text-xs">
                    <h3 className="font-semibold uppercase tracking-wider text-[var(--gold)] border-b border-neutral-100 dark:border-neutral-800 pb-2">Shipping Details</h3>
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-light">Recipient:</span>
                      <span className="font-medium">{shippingForm.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-light">Address:</span>
                      <span className="font-medium text-right">
                        {shippingForm.addressLine1} {shippingForm.addressLine2 && `, ${shippingForm.addressLine2}`} <br />
                        {shippingForm.city}, {shippingForm.state} {shippingForm.postalCode} <br />
                        {shippingForm.country}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-light">Delivery Carrier:</span>
                      <span className="font-medium uppercase tracking-wider">
                        {deliveryMethod === 'standard' ? 'Complementary Standard' : deliveryMethod === 'express' ? 'Express Air' : 'Next-Day Priority'}
                      </span>
                    </div>
                  </div>

                  {/* Payment info review */}
                  <div className="border border-[var(--luxury-border)] bg-white dark:bg-neutral-900 p-5 flex flex-col gap-3 text-xs">
                    <h3 className="font-semibold uppercase tracking-wider text-[var(--gold)] border-b border-neutral-100 dark:border-neutral-800 pb-2">Payment Details</h3>
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-light">Method:</span>
                      <span className="font-medium uppercase tracking-wider">
                        {paymentType === 'card' 
                          ? `Credit Card ending in *${paymentForm.cardNumber.slice(-4)}` 
                          : paymentType === 'applepay' 
                          ? 'Apple Pay Secure API' 
                          : 'PayPal Balance'}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setStep(3)}
                      className="border border-neutral-200 dark:border-neutral-800 text-primary px-6 py-3.5 text-xs font-semibold tracking-widest uppercase hover:bg-neutral-100 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 stroke-[1.2]" /> Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="bg-[var(--gold)] text-white hover:bg-black dark:hover:bg-white dark:hover:text-black px-10 py-4.5 text-xs font-semibold tracking-widest uppercase transition-all shadow-md"
                    >
                      Place Order Securely (${finalTotal})
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Right: Cart Summary Sidebar (4 Columns) */}
            <aside className="lg:col-span-4 flex flex-col gap-6 sticky top-28 bg-neutral-50 dark:bg-neutral-950 p-6 border border-[var(--luxury-border)]">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase border-b border-[var(--luxury-border)] pb-3">Bag Summary</h3>
              
              {/* Product List */}
              <div className="flex flex-col gap-4 max-h-72 overflow-y-auto no-scrollbar">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-3 text-xs border-b border-neutral-100 dark:border-neutral-800/80 pb-3">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-16 object-cover bg-neutral-100" />
                    <div className="flex-grow">
                      <h4 className="font-light line-clamp-1">{item.product.name}</h4>
                      <p className="text-[9px] text-neutral-400 mt-0.5">
                        {item.selectedColor} {item.selectedSize && `| Size: ${item.selectedSize}`} <br />
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-semibold">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Promo details */}
              {couponCode && (
                <div className="bg-[var(--gold)]/10 border border-[var(--gold)]/20 px-3 py-2 text-xs flex justify-between items-center text-[var(--gold)] font-medium">
                  <span className="flex items-center gap-1 uppercase tracking-wider"><Tag className="w-3.5 h-3.5" /> {couponCode}Applied</span>
                  <span>-{discount}%</span>
                </div>
              )}

              {/* Price Calculations */}
              <div className="flex flex-col gap-3 text-xs border-t border-[var(--luxury-border)] pt-4">
                <div className="flex justify-between text-neutral-500 font-light">
                  <span>Bag Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span>-${discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-500 font-light">
                  <span>Shipping Cost</span>
                  <span>{shippingCost() === 0 ? 'Complementary' : `$${shippingCost()}`}</span>
                </div>
                <div className="flex justify-between items-baseline border-t border-[var(--luxury-border)] pt-3 text-sm font-semibold uppercase tracking-widest">
                  <span>Total Due</span>
                  <span className="text-lg font-bold text-primary">${finalTotal}</span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="border-t border-[var(--luxury-border)] pt-4 flex flex-col gap-2.5 text-[9px] uppercase tracking-wider text-neutral-500">
                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[var(--gold)]" /> 256-bit Encrypted SSL Gateway</div>
                <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-[var(--gold)]" /> Complementary Shipping Guarantee</div>
              </div>
            </aside>

          </div>
        ) : (
          
          /* STEP 5: SUCCESS CONFIRMATION SCREEN */
          <ScrollReveal direction="none" className="max-w-xl mx-auto text-center py-12 bg-neutral-50 dark:bg-neutral-950/50 border border-[var(--luxury-border)] p-8 md:p-12">
            <div className="w-16 h-16 bg-[var(--gold)] text-black rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              Purchase Successful
            </span>
            <h1 className="text-3xl font-light text-serif tracking-wide mt-2">
              Thank You for Your Order.
            </h1>
            
            <p className="mt-4 text-xs font-mono text-neutral-400">Order ID: #{orderResultId}</p>

            <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-sm mx-auto">
              Your order is being prepared at our Florence studio. A shipping confirmation containing your DHL tracking details has been sent to your email.
            </p>

            <div className="w-12 h-[1px] bg-[var(--gold)] mx-auto mt-8 mb-6" />

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => router.push('/dashboard?tab=orders')}
                className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all"
              >
                Track Orders
              </button>
              <button
                onClick={() => router.push('/shop')}
                className="border border-neutral-200 dark:border-neutral-800 text-primary hover:bg-neutral-100 px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </ScrollReveal>
        )}

      </div>
    </div>
  );
}
