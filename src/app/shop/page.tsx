'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  SlidersHorizontal, X, ArrowUpDown, ChevronDown, Check, Star 
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, Product } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/shared/ScrollReveal';

// Subcomponent to wrap page contents and access useSearchParams safely
function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search parameters sync
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  
  // Sort State
  const [sortBy, setSortBy] = useState('featured'); // featured, price-asc, price-desc, rating
  
  // Layout States
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // List of all unique colors from products data for filter options
  const allColors = Array.from(
    new Set(
      PRODUCTS.flatMap((p) => p.colors.map((c) => c.name))
    )
  );

  const toggleColorFilter = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  const toggleAvailabilityFilter = (status: string) => {
    setSelectedAvailability((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const handleClearAllFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(3000);
    setSelectedColors([]);
    setMinRating(null);
    setSelectedAvailability([]);
    setSortBy('featured');
    // Clear URL search params
    router.push('/shop');
  };

  // Filter & Sort Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }
    
    // 2. Search Query Filter
    if (
      searchQuery &&
      !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !product.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // 3. Price Filter
    if (product.price > maxPrice) {
      return false;
    }

    // 4. Color Filter
    if (
      selectedColors.length > 0 &&
      !product.colors.some((color) => selectedColors.includes(color.name))
    ) {
      return false;
    }

    // 5. Rating Filter
    if (minRating !== null && product.rating < minRating) {
      return false;
    }

    // 6. Availability Filter
    if (
      selectedAvailability.length > 0 &&
      !selectedAvailability.includes(product.availability)
    ) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Featured / default sorting
    if (sortBy === 'featured') {
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
    }
    return 0;
  });

  return (
    <div className="bg-white dark:bg-neutral-900 transition-all duration-500 min-h-screen text-primary py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Banner Section */}
        <ScrollReveal className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
            Zaryal Co Catalog
          </span>
          <h1 className="text-3xl md:text-5xl font-light text-serif tracking-wide mt-2">
            {selectedCategory === 'All' ? 'The Collections' : selectedCategory}
          </h1>
          <p className="mt-4 text-xs font-light tracking-widest text-neutral-400 uppercase">
            Showing {filteredProducts.length} premium pieces
          </p>
        </ScrollReveal>

        {/* Action Header: Search, Filter Toggle (Mobile), Sort */}
        <div className="border-y border-[var(--luxury-border)] py-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden w-full sm:w-auto flex items-center justify-center gap-2 border border-neutral-200 dark:border-neutral-800 px-6 py-3 text-xs font-semibold tracking-widest uppercase hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 stroke-[1.2]" /> Filters
          </button>

          {/* Search Bar inside Shop */}
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search in category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-4 py-2.5 text-xs focus:outline-none focus:border-[var(--gold)] text-primary placeholder:text-neutral-400 uppercase tracking-widest"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Selection */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold hidden md:inline">Sort By:</span>
            <div className="relative w-full sm:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-2.5 text-xs font-medium tracking-wide uppercase focus:outline-none appearance-none cursor-pointer pr-10"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500">
                <ChevronDown className="w-4 h-4 stroke-[1.2]" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Sidebar + Product Grid */}
        <div className="flex gap-10 items-start">
          
          {/* Sidebar Filter Panel (Desktop Only) */}
          <aside className="hidden lg:flex flex-col gap-8 w-64 flex-shrink-0 sticky top-28">
            <div className="flex justify-between items-center border-b border-[var(--luxury-border)] pb-3">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase">Filters</h3>
              <button
                onClick={handleClearAllFilters}
                className="text-[10px] font-semibold text-[var(--gold)] hover:underline uppercase tracking-wider"
              >
                Clear All
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-1">Category</span>
              <button
                onClick={() => setSelectedCategory('All')}
                className={`text-xs text-left py-1 tracking-wider uppercase transition-colors ${
                  selectedCategory === 'All' ? 'text-[var(--gold)] font-semibold' : 'text-neutral-500 hover:text-black dark:hover:text-white'
                }`}
              >
                All Accessories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs text-left py-1 tracking-wider uppercase transition-colors ${
                    selectedCategory === cat ? 'text-[var(--gold)] font-semibold' : 'text-neutral-500 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Price Range */}
            <div className="border-t border-[var(--luxury-border)] pt-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Max Price: ${maxPrice}</span>
              <input
                type="range"
                min="50"
                max="3000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--gold)] bg-neutral-100 dark:bg-neutral-800"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 mt-2 font-mono">
                <span>$50</span>
                <span>$3,000</span>
              </div>
            </div>

            {/* Color Filter */}
            <div className="border-t border-[var(--luxury-border)] pt-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Colors</span>
              <div className="flex flex-col gap-2">
                {allColors.map((colorName) => {
                  const isChecked = selectedColors.includes(colorName);
                  return (
                    <label 
                      key={colorName} 
                      className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300 cursor-pointer hover:text-black dark:hover:text-white tracking-wide uppercase"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleColorFilter(colorName)}
                        className="rounded border-neutral-300 accent-[var(--gold)] text-white w-3.5 h-3.5"
                      />
                      <span>{colorName}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="border-t border-[var(--luxury-border)] pt-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Minimum Rating</span>
              <div className="flex flex-col gap-2">
                {[5, 4.8, 4.6].map((ratingVal) => (
                  <button
                    key={ratingVal}
                    onClick={() => setMinRating(minRating === ratingVal ? null : ratingVal)}
                    className={`text-xs text-left flex items-center gap-2 transition-colors ${
                      minRating === ratingVal ? 'text-[var(--gold)] font-semibold' : 'text-neutral-500 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    <span className="text-amber-500">★</span>
                    <span className="tracking-wide">{ratingVal}+ Stars</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Filter */}
            <div className="border-t border-[var(--luxury-border)] pt-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Availability</span>
              <div className="flex flex-col gap-2">
                {['in_stock', 'low_stock'].map((status) => {
                  const isChecked = selectedAvailability.includes(status);
                  return (
                    <label 
                      key={status} 
                      className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300 cursor-pointer hover:text-black dark:hover:text-white tracking-wide uppercase"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleAvailabilityFilter(status)}
                        className="rounded border-neutral-300 accent-[var(--gold)] text-white w-3.5 h-3.5"
                      />
                      <span>{status.replace('_', ' ')}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-grow w-full">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 border border-dashed border-neutral-200 dark:border-neutral-800">
                <p className="text-neutral-500 text-sm font-light uppercase tracking-widest">No premium items match your filter settings.</p>
                <button
                  onClick={handleClearAllFilters}
                  className="mt-6 text-xs text-[var(--gold)] font-semibold hover:underline uppercase tracking-widest"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, idx) => (
                  <ScrollReveal key={product.id} direction="up" delay={(idx % 3) * 0.08}>
                    <ProductCard product={product} />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-out Mobile Filters (Mobile/Tablet drawer overlay) */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[110] flex lg:hidden">
          <div 
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <div className="relative bg-white dark:bg-neutral-900 w-full max-w-xs h-full flex flex-col p-6 overflow-y-auto z-10 border-r border-[var(--luxury-border)] text-primary">
            <div className="flex justify-between items-center pb-4 border-b border-[var(--luxury-border)] mb-6">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase">Filters</h3>
              <button
                onClick={() => {
                  handleClearAllFilters();
                  setMobileFiltersOpen(false);
                }}
                className="text-[10px] font-semibold text-[var(--gold)] uppercase"
              >
                Clear All
              </button>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="w-5 h-5 stroke-[1.2]" />
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex flex-col gap-2.5 mb-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-1">Category</span>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setMobileFiltersOpen(false);
                }}
                className={`text-xs text-left py-1 tracking-wider uppercase ${
                  selectedCategory === 'All' ? 'text-[var(--gold)] font-semibold' : 'text-neutral-500'
                }`}
              >
                All Accessories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setMobileFiltersOpen(false);
                  }}
                  className={`text-xs text-left py-1 tracking-wider uppercase ${
                    selectedCategory === cat ? 'text-[var(--gold)] font-semibold' : 'text-neutral-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Price Filter */}
            <div className="border-t border-[var(--luxury-border)] pt-6 mb-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Max Price: ${maxPrice}</span>
              <input
                type="range"
                min="50"
                max="3000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--gold)]"
              />
            </div>

            {/* Colors Filter */}
            <div className="border-t border-[var(--luxury-border)] pt-6 mb-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Colors</span>
              <div className="flex flex-col gap-2">
                {allColors.map((colorName) => (
                  <label key={colorName} className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                    <input
                      type="checkbox"
                      checked={selectedColors.includes(colorName)}
                      onChange={() => toggleColorFilter(colorName)}
                      className="rounded border-neutral-300 accent-[var(--gold)] w-3.5 h-3.5"
                    />
                    <span>{colorName}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Ratings Filter */}
            <div className="border-t border-[var(--luxury-border)] pt-6 mb-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-3">Min Rating</span>
              <div className="flex flex-col gap-2">
                {[5, 4.8, 4.6].map((ratingVal) => (
                  <button
                    key={ratingVal}
                    onClick={() => setMinRating(minRating === ratingVal ? null : ratingVal)}
                    className={`text-xs text-left flex items-center gap-2 ${
                      minRating === ratingVal ? 'text-[var(--gold)] font-semibold' : 'text-neutral-500'
                    }`}
                  >
                    <span className="text-amber-500">★</span>
                    <span>{ratingVal}+ Stars</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-4 bg-black text-white dark:bg-white dark:text-black py-3 text-xs tracking-widest uppercase font-semibold w-full"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-sm font-light tracking-[0.2em] uppercase text-neutral-400">Loading catalog...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
