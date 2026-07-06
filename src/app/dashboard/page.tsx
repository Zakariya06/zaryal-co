'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  User, ShoppingBag, Heart, MapPin, CreditCard, 
  Settings, LogOut, Plus, Trash2, Edit2, Check 
} from 'lucide-react';
import { useAuthStore, Address, PaymentMethod } from '@/store/useAuthStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/shared/ScrollReveal';

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Auth state
  const user = useAuthStore((state) => state.user);
  const orders = useAuthStore((state) => state.orders);
  const addresses = useAuthStore((state) => state.addresses);
  const paymentMethods = useAuthStore((state) => state.paymentMethods);
  
  // Auth actions
  const logout = useAuthStore((state) => state.logout);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const addAddress = useAuthStore((state) => state.addAddress);
  const deleteAddress = useAuthStore((state) => state.deleteAddress);
  const addPaymentMethod = useAuthStore((state) => state.addPaymentMethod);
  const deletePaymentMethod = useAuthStore((state) => state.deletePaymentMethod);

  // Wishlist state
  const wishlistIds = useWishlistStore((state) => state.wishlist);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  // Tab State
  const tabParam = searchParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState(tabParam);

  // Sync tab with URL search parameter
  useEffect(() => {
    setActiveTab(searchParams.get('tab') || 'profile');
  }, [searchParams]);

  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    router.push(`/dashboard?tab=${tabName}`);
  };

  // Form states
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');

  const [addAddressOpen, setAddAddressOpen] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '', addressLine1: '', addressLine2: '', city: '', state: '', postalCode: '', country: 'United States', isDefault: false
  });

  const [addCardOpen, setAddCardOpen] = useState(false);
  const [cardForm, setCardForm] = useState({
    type: 'card' as const, cardBrand: 'Visa', last4: '', expiryDate: ''
  });

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: profileName, phone: profilePhone });
    setEditProfileOpen(false);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.name || !addressForm.addressLine1 || !addressForm.city || !addressForm.postalCode) return;
    addAddress(addressForm);
    setAddressForm({ name: '', addressLine1: '', addressLine2: '', city: '', state: '', postalCode: '', country: 'United States', isDefault: false });
    setAddAddressOpen(false);
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardForm.last4 || !cardForm.expiryDate) return;
    addPaymentMethod(cardForm);
    setCardForm({ type: 'card', cardBrand: 'Visa', last4: '', expiryDate: '' });
    setAddCardOpen(false);
  };

  const handleLogoutClick = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors duration-500 text-primary py-12 md:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Page Header */}
        <ScrollReveal className="mb-12 border-b border-[var(--luxury-border)] pb-8">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
            Aurelia Portal
          </span>
          <h1 className="text-3xl md:text-5xl font-light text-serif tracking-wide mt-2">
            My Account
          </h1>
          <p className="mt-2 text-xs font-light text-neutral-400">Welcome back, {user?.name || 'Guest'}.</p>
        </ScrollReveal>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Sidebar Navigation (3 Columns) */}
          <aside className="lg:col-span-3 flex flex-col gap-1.5 border-r border-transparent lg:border-[var(--luxury-border)] pr-0 lg:pr-8">
            {[
              { id: 'profile', label: 'Personal Profile', icon: <User className="w-4 h-4 stroke-[1.2]" /> },
              { id: 'orders', label: 'Order History', icon: <ShoppingBag className="w-4 h-4 stroke-[1.2]" />, badge: orders.length },
              { id: 'wishlist', label: 'My Wishlist', icon: <Heart className="w-4 h-4 stroke-[1.2]" />, badge: wishlistProducts.length },
              { id: 'addresses', label: 'Saved Addresses', icon: <MapPin className="w-4 h-4 stroke-[1.2]" /> },
              { id: 'payments', label: 'Payment Options', icon: <CreditCard className="w-4 h-4 stroke-[1.2]" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-3.5 px-4 py-3.5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 border-l-2 focus:outline-none ${
                  activeTab === tab.id
                    ? 'border-[var(--gold)] text-[var(--gold)] bg-neutral-50 dark:bg-neutral-950 font-bold'
                    : 'border-transparent text-neutral-500 hover:text-black dark:hover:text-white'
                }`}
              >
                {tab.icon}
                <span className="flex-grow text-left">{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="bg-black dark:bg-white text-white dark:text-black text-[9px] font-bold px-2 py-0.5 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}

            <button
              onClick={handleLogoutClick}
              className="flex items-center gap-3.5 px-4 py-3.5 text-xs font-semibold tracking-wider uppercase text-red-500 hover:bg-red-500/5 transition-colors border-l-2 border-transparent mt-6 focus:outline-none"
            >
              <LogOut className="w-4 h-4 stroke-[1.2]" />
              <span>Log Out</span>
            </button>
          </aside>

          {/* Right Contents Panel (9 Columns) */}
          <div className="lg:col-span-9 bg-neutral-50 dark:bg-neutral-950/50 border border-[var(--luxury-border)] p-6 md:p-10 min-h-[450px]">
            
            {/* 1. PERSONAL PROFILE */}
            {activeTab === 'profile' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-lg font-light text-serif tracking-wider">Personal Profile</h3>
                  <p className="text-xs text-neutral-400 mt-1 font-light">View and edit your personal account details.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 border-y border-[var(--luxury-border)] py-6">
                  <img
                    src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"}
                    alt={user?.name}
                    className="w-20 h-20 rounded-full object-cover border border-neutral-200 dark:border-neutral-800"
                  />
                  <div className="text-center sm:text-left flex-grow">
                    <h4 className="text-base font-semibold">{user?.name}</h4>
                    <p className="text-xs text-neutral-400 font-mono mt-0.5">{user?.email}</p>
                    <p className="text-xs text-neutral-400 mt-1 font-light">{user?.phone || 'No telephone configured'}</p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileName(user?.name || '');
                      setProfilePhone(user?.phone || '');
                      setEditProfileOpen(true);
                    }}
                    className="border border-neutral-200 dark:border-neutral-800 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase hover:bg-neutral-100 transition-all flex items-center gap-2"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit Profile
                  </button>
                </div>

                {editProfileOpen && (
                  <form onSubmit={handleProfileSave} className="flex flex-col gap-4 bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] p-6 animate-scale-in">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">Edit Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Full Name</label>
                        <input
                          type="text"
                          required
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none focus:border-[var(--gold)]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Phone Number</label>
                        <input
                          type="tel"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                          className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none focus:border-[var(--gold)]"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => setEditProfileOpen(false)}
                        className="text-xs font-medium tracking-wider uppercase px-4 py-2 hover:bg-neutral-100 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] px-6 py-2.5 text-xs font-semibold tracking-widest uppercase transition-colors"
                      >
                        Save Settings
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* 2. ORDER HISTORY */}
            {activeTab === 'orders' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-lg font-light text-serif tracking-wider">Order History</h3>
                  <p className="text-xs text-neutral-400 mt-1 font-light">Track shipping progress and inspect invoices of purchase history.</p>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-16 bg-white dark:bg-neutral-900 border border-[var(--luxury-border)]">
                    <p className="text-neutral-500 text-xs font-light uppercase tracking-widest">You have not placed any orders yet.</p>
                    <button
                      onClick={() => router.push('/shop')}
                      className="mt-6 text-xs text-[var(--gold)] font-semibold hover:underline uppercase tracking-widest"
                    >
                      Browse Catalog
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {orders.map((order) => (
                      <div 
                        key={order.id} 
                        className="border border-[var(--luxury-border)] bg-white dark:bg-neutral-900 p-6 flex flex-col gap-4 shadow-sm"
                      >
                        {/* Order Meta Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-100 dark:border-neutral-800 pb-3 gap-2 text-xs">
                          <div>
                            <span className="font-semibold tracking-wide text-primary">Order ID: #{order.id}</span>
                            <span className="text-neutral-400 font-light ml-4">{order.date}</span>
                          </div>
                          <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 border ${
                            order.status === 'Delivered' 
                              ? 'border-emerald-500/20 text-emerald-600 bg-emerald-500/5' 
                              : 'border-[var(--gold)]/20 text-[var(--gold)] bg-[var(--gold)]/5'
                          }`}>
                            {order.status}
                          </span>
                        </div>

                        {/* Order Items */}
                        <div className="flex flex-col gap-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex gap-4 text-xs">
                              <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-14 object-cover bg-neutral-100" />
                              <div className="flex-grow">
                                <h5 className="font-light line-clamp-1">{item.product.name}</h5>
                                <p className="text-[9px] text-neutral-400 mt-0.5">
                                  {item.selectedColor} {item.selectedSize && `| Size: ${item.selectedSize}`} <br />
                                  Qty: {item.quantity}
                                </p>
                              </div>
                              <span className="font-semibold">${item.product.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Order Summary Calculations */}
                        <div className="border-t border-neutral-100 dark:border-neutral-800 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-xs">
                          <div>
                            <p className="text-neutral-400 font-light">Payment: <span className="font-medium text-primary">{order.paymentMethod}</span></p>
                            <p className="text-neutral-400 font-light mt-1">Shipping to: <span className="font-medium text-primary">{order.shippingAddress.name}, {order.shippingAddress.city}</span></p>
                          </div>
                          <div className="text-right w-full sm:w-auto">
                            <span className="text-neutral-400 font-light">Total Paid: </span>
                            <span className="text-base font-bold text-[var(--gold)]">${order.total}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. MY WISHLIST */}
            {activeTab === 'wishlist' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-lg font-light text-serif tracking-wider">My Wishlist</h3>
                  <p className="text-xs text-neutral-400 mt-1 font-light font-sans">Curated items saved for future acquisition.</p>
                </div>

                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-16 bg-white dark:bg-neutral-900 border border-[var(--luxury-border)]">
                    <p className="text-neutral-500 text-xs font-light uppercase tracking-widest font-sans">Your wishlist is empty.</p>
                    <button
                      onClick={() => router.push('/shop')}
                      className="mt-6 text-xs text-[var(--gold)] font-semibold hover:underline uppercase tracking-widest"
                    >
                      Browse Catalog
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {wishlistProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. SAVED ADDRESSES */}
            {activeTab === 'addresses' && (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg font-light text-serif tracking-wider">Saved Addresses</h3>
                    <p className="text-xs text-neutral-400 mt-1 font-light">Manage your default shipping coordinates.</p>
                  </div>
                  <button
                    onClick={() => setAddAddressOpen(true)}
                    className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] text-xs font-semibold tracking-widest uppercase px-4 py-2.5 flex items-center gap-1.5 transition-colors focus:outline-none"
                  >
                    <Plus className="w-4 h-4" /> Add Address
                  </button>
                </div>

                {/* Add Address Modal Form */}
                {addAddressOpen && (
                  <form onSubmit={handleAddressSubmit} className="flex flex-col gap-4 bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] p-6 animate-scale-in">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">New Address</h4>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Label / Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Home, Office, Studio"
                        value={addressForm.name}
                        onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Address Line 1</label>
                      <input
                        type="text"
                        required
                        value={addressForm.addressLine1}
                        onChange={(e) => setAddressForm({ ...addressForm, addressLine1: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Address Line 2 (Optional)</label>
                      <input
                        type="text"
                        value={addressForm.addressLine2}
                        onChange={(e) => setAddressForm({ ...addressForm, addressLine2: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="City"
                        value={addressForm.city}
                        onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="State"
                        value={addressForm.state}
                        onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Postal Code"
                        value={addressForm.postalCode}
                        onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <input
                        id="default-check"
                        type="checkbox"
                        checked={addressForm.isDefault}
                        onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                        className="accent-[var(--gold)] w-3.5 h-3.5"
                      />
                      <label htmlFor="default-check" className="text-[10px] uppercase font-bold text-neutral-400 cursor-pointer">Set as default address</label>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => setAddAddressOpen(false)}
                        className="text-xs font-medium tracking-wider uppercase px-4 py-2 hover:bg-neutral-100"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-black text-white dark:bg-white dark:text-black px-6 py-2.5 text-xs font-semibold tracking-widest uppercase transition-colors"
                      >
                        Add Address
                      </button>
                    </div>
                  </form>
                )}

                {/* Addresses Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id}
                      className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] p-5 flex flex-col justify-between shadow-sm text-xs relative"
                    >
                      {addr.isDefault && (
                        <span className="absolute top-4 right-4 text-[9px] uppercase tracking-widest font-bold text-[var(--gold)] flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" /> Default
                        </span>
                      )}
                      
                      <div>
                        <h4 className="font-semibold uppercase tracking-wider text-[var(--gold)] border-b border-neutral-100 dark:border-neutral-800 pb-1.5 mb-3">{addr.name}</h4>
                        <p className="font-light text-neutral-600 dark:text-neutral-400">
                          {addr.addressLine1} <br />
                          {addr.addressLine2 && `${addr.addressLine2}, `}
                          {addr.city}, {addr.state} {addr.postalCode} <br />
                          {addr.country}
                        </p>
                      </div>

                      <div className="flex justify-end border-t border-neutral-50 dark:border-neutral-800/80 pt-4 mt-6">
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="text-neutral-400 hover:text-red-500 flex items-center gap-1.5 uppercase font-semibold text-[9px] tracking-widest focus:outline-none"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. PAYMENT OPTIONS */}
            {activeTab === 'payments' && (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg font-light text-serif tracking-wider">Payment Options</h3>
                    <p className="text-xs text-neutral-400 mt-1 font-light">Securely manage your credit cards and wallets.</p>
                  </div>
                  <button
                    onClick={() => setAddCardOpen(true)}
                    className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] text-xs font-semibold tracking-widest uppercase px-4 py-2.5 flex items-center gap-1.5 transition-colors focus:outline-none"
                  >
                    <Plus className="w-4 h-4" /> Add Card
                  </button>
                </div>

                {/* Add Card Form Modal */}
                {addCardOpen && (
                  <form onSubmit={handleCardSubmit} className="flex flex-col gap-4 bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] p-6 animate-scale-in">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">New Card Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Card Brand</label>
                        <select
                          value={cardForm.cardBrand}
                          onChange={(e) => setCardForm({ ...cardForm, cardBrand: e.target.value })}
                          className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-3 py-2.5 text-xs focus:outline-none"
                        >
                          <option value="Visa">Visa</option>
                          <option value="Mastercard">Mastercard</option>
                          <option value="American Express">American Express</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Last 4 Digits</label>
                        <input
                          type="text"
                          maxLength={4}
                          required
                          placeholder="4242"
                          value={cardForm.last4}
                          onChange={(e) => setCardForm({ ...cardForm, last4: e.target.value.replace(/[^0-9]/gi, '') })}
                          className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none font-mono"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Expiration Date (MM/YY)</label>
                      <input
                        type="text"
                        maxLength={5}
                        required
                        placeholder="12/28"
                        value={cardForm.expiryDate}
                        onChange={(e) => setCardForm({ ...cardForm, expiryDate: e.target.value })}
                        className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none font-mono"
                      />
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => setAddCardOpen(false)}
                        className="text-xs font-medium tracking-wider uppercase px-4 py-2 hover:bg-neutral-100"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-black text-white dark:bg-white dark:text-black px-6 py-2.5 text-xs font-semibold tracking-widest uppercase transition-colors"
                      >
                        Save Card
                      </button>
                    </div>
                  </form>
                )}

                {/* Cards List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
                  {paymentMethods.map((pay) => (
                    <div 
                      key={pay.id}
                      className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] p-6 flex flex-col justify-between shadow-sm text-xs relative"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-6 h-6 text-[var(--gold)] stroke-[1.2]" />
                          <div>
                            <h4 className="font-semibold uppercase tracking-wider text-primary">{pay.cardBrand}</h4>
                            <p className="text-[10px] text-neutral-400 font-mono mt-0.5">•••• •••• •••• {pay.last4}</p>
                          </div>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-mono">Exp: {pay.expiryDate}</span>
                      </div>

                      <div className="flex justify-end border-t border-neutral-50 dark:border-neutral-800/80 pt-4 mt-6">
                        <button
                          onClick={() => deletePaymentMethod(pay.id)}
                          className="text-neutral-400 hover:text-red-500 flex items-center gap-1.5 uppercase font-semibold text-[9px] tracking-widest focus:outline-none"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default function UserDashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-sm font-light tracking-[0.2em] uppercase text-neutral-400">Loading profile...</div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
