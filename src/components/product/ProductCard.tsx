'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlist = useWishlistStore((state) => state.wishlist);
  const inWishlist = wishlist.includes(product.id);

  const discountAmount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add default color and size (if available)
    const defaultColor = product.colors[0]?.name || 'Default';
    const defaultSize = product.sizes ? product.sizes[0] : undefined;
    addItem(product, defaultColor, defaultSize, 1);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <>
      <div 
        className="group relative flex flex-col bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/80 select-none overflow-hidden transition-all duration-500"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        
        {/* Product Image Frame */}
        <Link href={`/product/${product.id}`} className="relative block aspect-[3/4] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950">
          
          {/* Default Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out ${
              isHovered && product.images[1] ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
            loading="lazy"
          />

          {/* Secondary Hover Image */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} lifestyle`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out ${
                isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              loading="lazy"
            />
          )}

          {/* Luxury Tags & Badges */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {discountAmount > 0 && (
              <span className="bg-black text-white dark:bg-white dark:text-black text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1">
                -{discountAmount}% OFF
              </span>
            )}
            {product.isLimitedEdition && (
              <span className="bg-[var(--gold)] text-black text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1">
                Limited Edition
              </span>
            )}
            {product.isNew && !discountAmount && (
              <span className="bg-white border border-black/10 dark:bg-neutral-900 text-primary text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1">
                New Arrival
              </span>
            )}
          </div>

          {/* Quick Wishlist Toggle */}
          <button
            onClick={handleToggleWishlist}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 dark:bg-neutral-900/90 text-primary shadow-sm hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none"
            aria-label="Add to wishlist"
          >
            <Heart 
              className={`w-4 h-4 transition-colors ${
                inWishlist ? 'fill-[var(--gold)] stroke-[var(--gold)] text-[var(--gold)]' : 'stroke-[1.2]'
              }`} 
            />
          </button>

          {/* Fading Hover Action Overlay (Desktop Only) */}
          <div className="absolute inset-0 hidden md:flex flex-col justify-end p-4 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
            <div className="flex gap-2 w-full">
              <button
                onClick={() => setQuickViewOpen(true)}
                className="flex-1 bg-white text-black text-[10px] font-medium tracking-[0.25em] uppercase py-3 flex items-center justify-center gap-2 hover:bg-[var(--gold)] hover:text-white transition-all duration-300"
              >
                <Eye className="w-3.5 h-3.5 stroke-[1.2]" /> Quick View
              </button>
              
              <button
                onClick={handleAddToCart}
                disabled={product.availability === 'out_of_stock'}
                className="flex-1 bg-black text-white text-[10px] font-medium tracking-[0.25em] uppercase py-3 flex items-center justify-center gap-2 hover:bg-[var(--gold)] hover:text-white border border-white/20 transition-all duration-300 disabled:bg-neutral-500 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-3.5 h-3.5 stroke-[1.2]" /> Add to Bag
              </button>
            </div>
          </div>
        </Link>

        {/* Product Meta Info */}
        <div className="p-4 md:p-5 flex flex-col flex-grow bg-white dark:bg-neutral-900 border-t border-neutral-50 dark:border-neutral-800/80">
          <span className="text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-400">
            {product.category}
          </span>
          <Link href={`/product/${product.id}`} className="mt-1 text-xs md:text-sm font-light text-primary tracking-wide hover:text-[var(--gold)] transition-colors line-clamp-1">
            {product.name}
          </Link>
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="text-xs md:text-sm font-semibold text-primary">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] md:text-xs text-neutral-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            
            {/* Simple star rating display */}
            <span className="text-[10px] tracking-wide text-neutral-500 dark:text-neutral-400 flex items-center gap-1 font-medium">
              ★ {product.rating}
            </span>
          </div>

          {/* Action Row for Mobile/Tablet (Visible always on small screens) */}
          <div className="flex gap-1.5 mt-4 pt-4 border-t border-neutral-50 dark:border-neutral-800/80 md:hidden">
            <button
              onClick={() => setQuickViewOpen(true)}
              className="flex-1 bg-neutral-50 dark:bg-neutral-800 text-primary text-[9px] font-medium tracking-[0.2em] uppercase py-2.5 flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3 h-3 stroke-[1.2]" /> View
            </button>
            <button
              onClick={handleAddToCart}
              disabled={product.availability === 'out_of_stock'}
              className="flex-1 bg-black text-white dark:bg-white dark:text-black text-[9px] font-medium tracking-[0.2em] uppercase py-2.5 flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3 h-3 stroke-[1.2]" /> + Bag
            </button>
          </div>
        </div>

      </div>

      {/* Quick View Modal Portal */}
      <QuickViewModal 
        product={product} 
        isOpen={quickViewOpen} 
        onClose={() => setQuickViewOpen(false)} 
      />
    </>
  );
}
