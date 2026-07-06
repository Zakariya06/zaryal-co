'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Heart, ShoppingBag, User, Menu, X, 
  Sun, Moon, ArrowRight 
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useAuthStore } from '@/store/useAuthStore';
import { PRODUCTS } from '@/data/products';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const cartCount = useCartStore((state) => state.getCartCount());
  const toggleCart = useCartStore((state) => state.toggleCart);
  const wishlist = useWishlistStore((state) => state.wishlist);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync dark mode state from document class on mount
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Bags', path: '/shop?category=Bags' },
    { name: 'Sunglasses', path: '/shop?category=Sunglasses' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const filteredSearchProducts = searchQuery
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4)
    : [];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md py-4 border-[var(--luxury-border)] shadow-sm'
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Menu Button (Mobile) */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-1 lg:hidden text-primary hover:text-[var(--gold)] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 stroke-[1.2]" />
          </button>

          {/* Left Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-medium tracking-[0.25em] uppercase">
            {navItems.map((item) => {
              const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path.split('?')[0]));
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`hover-underline-gold transition-colors duration-300 ${
                    isActive ? 'text-[var(--gold)] font-semibold' : 'text-primary/70 hover:text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Logo Center */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0"
          >
            <span className="text-xl md:text-2xl font-light text-serif tracking-[0.4em] text-primary">
              ZARYAL_CO
            </span>
          </Link>

          {/* Right Controls */}
          <div className="flex items-center gap-4 md:gap-6">
            
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-1 text-primary hover:text-[var(--gold)] transition-colors"
              aria-label="Search items"
            >
              <Search className="w-5 h-5 stroke-[1.2]" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-1 text-primary hover:text-[var(--gold)] transition-colors hidden md:block"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 stroke-[1.2]" />
              ) : (
                <Moon className="w-5 h-5 stroke-[1.2]" />
              )}
            </button>

            {/* User Dashboard */}
            <Link
              href="/dashboard"
              className={`p-1 text-primary hover:text-[var(--gold)] transition-colors ${
                pathname === '/dashboard' ? 'text-[var(--gold)]' : ''
              }`}
              aria-label="User Account"
            >
              <User className="w-5 h-5 stroke-[1.2]" />
            </Link>

            {/* Wishlist */}
            <Link
              href="/dashboard?tab=wishlist"
              className="p-1 text-primary hover:text-[var(--gold)] transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.2]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--gold)] text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon Trigger */}
            <button
              onClick={toggleCart}
              className="p-1 text-primary hover:text-[var(--gold)] transition-colors relative focus:outline-none"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.2]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-black dark:bg-white text-white dark:text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex flex-col justify-start pt-24"
          >
            <div className="max-w-3xl mx-auto w-full px-6 flex flex-col">
              <div className="flex justify-between items-center border-b border-white/20 pb-4">
                <form onSubmit={handleSearchSubmit} className="w-full flex items-center gap-4">
                  <Search className="w-6 h-6 text-white/60 stroke-[1.2]" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search bags, sunglasses, collections..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none text-white text-lg font-light tracking-wide focus:outline-none placeholder:text-white/40"
                  />
                </form>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-1 text-white hover:text-[var(--gold)] transition-colors"
                >
                  <X className="w-6 h-6 stroke-[1.2]" />
                </button>
              </div>

              {/* Instant Search Results */}
              <AnimatePresence>
                {searchQuery && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="mt-8 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 shadow-2xl"
                  >
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400 mb-4">
                      Suggested Products
                    </h4>
                    {filteredSearchProducts.length > 0 ? (
                      <div className="flex flex-col gap-4">
                        {filteredSearchProducts.map((product) => (
                          <div 
                            key={product.id}
                            onClick={() => {
                              router.push(`/product/${product.id}`);
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center gap-4 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800/50 p-2 -mx-2 transition-colors"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-12 object-cover bg-neutral-100"
                            />
                            <div>
                              <p className="text-xs font-medium tracking-wide text-primary">{product.name}</p>
                              <p className="text-[10px] text-neutral-400 mt-0.5">{product.category}</p>
                            </div>
                            <span className="ml-auto text-xs font-semibold text-[var(--gold)]">
                              ${product.price}
                            </span>
                          </div>
                        ))}
                        <Link
                          href={`/shop?search=${encodeURIComponent(searchQuery)}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="mt-2 text-xs font-medium text-primary hover:text-[var(--gold)] flex items-center gap-2 border-t border-neutral-100 dark:border-neutral-800 pt-4"
                        >
                          View all matching items <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    ) : (
                      <p className="text-xs text-neutral-500 py-2">No matching luxury items found for "{searchQuery}".</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick Categories */}
              {!searchQuery && (
                <div className="mt-8 text-white/80">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-white/40 block mb-3">Popular Categories</span>
                  <div className="flex flex-wrap gap-2">
                    {['Bags', 'Sunglasses', 'Watches', 'Perfumes', 'Jewelry'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          router.push(`/shop?category=${cat}`);
                          setSearchOpen(false);
                        }}
                        className="border border-white/10 hover:border-white/40 text-xs px-4 py-2 hover:bg-white/5 transition-colors uppercase tracking-widest"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drawer Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="fixed inset-0 z-[100] bg-white dark:bg-black w-full max-w-sm flex flex-col p-6 border-r border-[var(--luxury-border)] shadow-2xl"
          >
            <div className="flex justify-between items-center mb-10">
              <span className="text-lg font-light text-serif tracking-[0.4em] text-primary">
                ZARYAL_CO
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-primary focus:outline-none"
              >
                <X className="w-5 h-5 stroke-[1.2]" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 text-sm font-light tracking-[0.25em] uppercase mb-auto">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[var(--gold)] transition-colors py-2 border-b border-neutral-100 dark:border-neutral-900"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="border-t border-neutral-200 dark:border-neutral-800 pt-6 mt-6 flex flex-col gap-4">
              <button
                onClick={toggleDarkMode}
                className="flex items-center gap-3 text-xs tracking-widest uppercase text-primary"
              >
                {darkMode ? (
                  <>
                    <Sun className="w-4 h-4 stroke-[1.2]" /> Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 stroke-[1.2]" /> Dark Mode
                  </>
                )}
              </button>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-xs tracking-widest uppercase text-primary"
              >
                <User className="w-4 h-4 stroke-[1.2]" /> My Account
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
