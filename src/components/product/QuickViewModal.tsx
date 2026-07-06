'use client';

import React, { useState } from 'react';
import { X, Star, Heart, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : undefined);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlist = useWishlistStore((state) => state.wishlist);
  const inWishlist = wishlist.includes(product.id);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    addItem(product, selectedColor, selectedSize, quantity);
    onClose();
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-white dark:bg-neutral-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-100 dark:border-neutral-800 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 z-10 bg-white/80 dark:bg-neutral-800/80 rounded-full text-primary hover:bg-[var(--gold)] hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[1.2]" />
          </button>

          {/* Left: Image Gallery */}
          <div className="relative bg-neutral-50 dark:bg-neutral-950 flex flex-col justify-center min-h-[350px] md:min-h-full">
            <div className="relative aspect-[3/4] w-full max-h-[500px] overflow-hidden">
              <img
                src={product.images[activeImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 dark:bg-neutral-900/80 text-primary hover:bg-[var(--gold)] hover:text-white rounded-full transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[1.2]" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 dark:bg-neutral-900/80 text-primary hover:bg-[var(--gold)] hover:text-white rounded-full transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[1.2]" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 p-4 justify-center bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800/80">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-12 h-16 border-2 transition-all ${
                      activeImageIndex === idx ? 'border-[var(--gold)]' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product details */}
          <div className="p-6 md:p-8 flex flex-col justify-between text-primary">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-neutral-400">
                {product.category}
              </span>
              
              <h2 className="text-xl md:text-2xl font-light text-serif tracking-wide mt-2">
                {product.name}
              </h2>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-current stroke-none" />
                  <span className="text-xs font-semibold ml-1 text-primary">{product.rating}</span>
                </div>
                <span className="text-xs text-neutral-400">({product.reviewsCount} reviews)</span>
                <span className={`text-[10px] uppercase font-semibold tracking-widest px-2.5 py-0.5 border ${
                  product.availability === 'in_stock' 
                    ? 'border-emerald-500/20 text-emerald-600 bg-emerald-500/5' 
                    : product.availability === 'low_stock'
                    ? 'border-amber-500/20 text-amber-600 bg-amber-500/5'
                    : 'border-red-500/20 text-red-600 bg-red-500/5'
                }`}>
                  {product.availability.replace('_', ' ')}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-lg md:text-xl font-bold">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through">${product.originalPrice}</span>
                )}
              </div>

              <p className="text-xs font-light text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
                {product.description}
              </p>

              {/* Color Select */}
              {product.colors.length > 0 && (
                <div className="mt-6">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 block mb-2">
                    Color: {selectedColor}
                  </span>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                          selectedColor === color.name 
                            ? 'border-black dark:border-white scale-110 shadow-sm' 
                            : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.value === '#000000' && typeof window !== 'undefined' && document.documentElement.classList.contains('dark') ? '#ffffff' : color.value }}
                        title={color.name}
                      >
                        {selectedColor === color.name && (
                          <Check className={`w-3.5 h-3.5 ${
                            color.name === 'Noir' || color.value === '#000000' 
                              ? 'text-white' 
                              : 'text-black'
                          }`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Select */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-6">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 block mb-2">
                    Size: {selectedSize}
                  </span>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`border text-[11px] font-medium tracking-wider px-3.5 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors uppercase ${
                          selectedSize === size
                            ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-semibold'
                            : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mt-6">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 block mb-2">
                  Quantity
                </span>
                <div className="flex items-center w-28 border border-neutral-200 dark:border-neutral-800">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="w-8 h-8 flex items-center justify-center text-sm font-light border-r border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                  >
                    -
                  </button>
                  <span className="flex-grow text-center text-xs font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="w-8 h-8 flex items-center justify-center text-sm font-light border-l border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800/80">
              <button
                onClick={handleAddToCart}
                disabled={product.availability === 'out_of_stock'}
                className="flex-grow bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white text-xs font-semibold tracking-widest uppercase py-4 flex items-center justify-center gap-2 transition-all duration-300 disabled:bg-neutral-400 disabled:cursor-not-allowed"
              >
                Add to Bag
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="p-4 border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white text-primary transition-all duration-300"
                aria-label="Add to wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[var(--gold)] stroke-[var(--gold)] text-[var(--gold)]' : ''}`} />
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
