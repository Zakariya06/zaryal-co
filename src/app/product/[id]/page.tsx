'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Star, Heart, ShoppingBag, Check, ChevronLeft, 
  ChevronRight, Truck, RotateCcw, ShieldCheck 
} from 'lucide-react';
import { PRODUCTS, Product } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'shipping' | 'reviews'>('details');

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlist = useWishlistStore((state) => state.wishlist);

  useEffect(() => {
    if (productId) {
      const foundProduct = PRODUCTS.find((p) => p.id === productId);
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedColor(foundProduct.colors[0]?.name || '');
        setSelectedSize(foundProduct.sizes ? foundProduct.sizes[0] : undefined);
        setActiveImageIndex(0);
        setQuantity(1);
      } else {
        router.push('/shop');
      }
    }
  }, [productId, router]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-white dark:bg-neutral-900 text-primary">
        <span className="text-sm font-light tracking-[0.25em] uppercase text-neutral-400">Loading Product...</span>
      </div>
    );
  }

  const inWishlist = wishlist.includes(product.id);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, selectedColor, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addItem(product, selectedColor, selectedSize, quantity);
    router.push('/checkout');
  };

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors duration-500 text-primary py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Breadcrumb */}
        <div className="text-[10px] tracking-widest uppercase text-neutral-400 mb-8 font-medium">
          <span className="hover:text-black dark:hover:text-white cursor-pointer" onClick={() => router.push('/')}>Home</span>
          <span className="mx-2">/</span>
          <span className="hover:text-black dark:hover:text-white cursor-pointer" onClick={() => router.push('/shop')}>Shop</span>
          <span className="mx-2">/</span>
          <span className="hover:text-black dark:hover:text-white cursor-pointer" onClick={() => router.push(`/shop?category=${product.category}`)}>{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-neutral-500 dark:text-neutral-400 font-semibold">{product.name}</span>
        </div>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left: Interactive Gallery with Zoom */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[3/4] bg-neutral-50 dark:bg-neutral-950 overflow-hidden border border-neutral-100 dark:border-neutral-800">
              <img
                src={product.images[activeImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 cursor-zoom-in"
              />
              
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 dark:bg-neutral-900/90 text-primary hover:bg-[var(--gold)] hover:text-white rounded-full shadow-sm transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[1.2]" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 dark:bg-neutral-900/90 text-primary hover:bg-[var(--gold)] hover:text-white rounded-full shadow-sm transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[1.2]" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {product.images.length > 1 && (
              <div className="flex gap-3 justify-center">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-20 border-2 transition-all ${
                      activeImageIndex === idx ? 'border-[var(--gold)]' : 'border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Technical detail parameters */}
          <div className="flex flex-col justify-start">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-light text-serif tracking-wide mt-2">
              {product.name}
            </h1>

            {/* Rating Summary */}
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-current stroke-none" />
                <span className="text-xs font-semibold ml-1 text-primary">{product.rating}</span>
              </div>
              <span className="text-xs text-neutral-400">({product.reviewsCount} customer critiques)</span>
              <span className="text-xs text-neutral-300 dark:text-neutral-700">|</span>
              <span className={`text-[10px] uppercase tracking-widest font-semibold ${
                product.availability === 'in_stock' ? 'text-emerald-600' : 'text-amber-500'
              }`}>
                {product.availability.replace('_', ' ')}
              </span>
            </div>

            {/* Price Frame */}
            <div className="flex items-baseline gap-4 mt-6">
              <span className="text-2xl font-bold tracking-wide">${product.price}</span>
              {product.originalPrice && (
                <span className="text-base text-neutral-400 line-through">${product.originalPrice}</span>
              )}
            </div>

            <p className="mt-6 text-sm font-light text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {product.description}
            </p>

            {/* Color Configurator */}
            {product.colors.length > 0 && (
              <div className="mt-8 border-t border-[var(--luxury-border)] pt-6">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 block mb-3">
                  Select Color: <span className="text-primary font-bold">{selectedColor}</span>
                </span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                        selectedColor === color.name 
                          ? 'border-black dark:border-white scale-110 shadow-md' 
                          : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      {selectedColor === color.name && (
                        <Check className={`w-4 h-4 ${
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

            {/* Size Configurator */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6 border-t border-[var(--luxury-border)] pt-6">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 block mb-3">
                  Select Size: <span className="text-primary font-bold">{selectedSize}</span>
                </span>
                <div className="flex gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`border text-xs font-medium tracking-wider px-4 py-2.5 transition-colors uppercase ${
                        selectedSize === size
                          ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-semibold'
                          : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Counter */}
            <div className="mt-6 border-t border-[var(--luxury-border)] pt-6">
              <span className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 block mb-3">
                Select Quantity
              </span>
              <div className="flex items-center w-32 border border-neutral-200 dark:border-neutral-800">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="w-10 h-10 flex items-center justify-center font-light border-r border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  -
                </button>
                <span className="flex-grow text-center text-xs font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-10 h-10 flex items-center justify-center font-light border-l border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-[var(--luxury-border)]">
              <button
                onClick={handleAddToCart}
                disabled={product.availability === 'out_of_stock'}
                className="flex-grow bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white text-xs font-semibold tracking-widest uppercase py-4.5 flex items-center justify-center gap-2 transition-all duration-300 disabled:bg-neutral-400"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.2]" /> Add to Bag
              </button>
              
              <button
                onClick={handleBuyNow}
                disabled={product.availability === 'out_of_stock'}
                className="flex-grow border border-black dark:border-white text-primary hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-xs font-semibold tracking-widest uppercase py-4.5 transition-all duration-300 disabled:border-neutral-400 disabled:text-neutral-400"
              >
                Buy Now
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className="p-4 border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-all duration-300 text-primary"
                aria-label="Add to wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[var(--gold)] stroke-[var(--gold)] text-[var(--gold)]' : ''}`} />
              </button>
            </div>

            {/* Premium Guarantee Badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[var(--luxury-border)] text-center text-neutral-500">
              <div className="flex flex-col items-center gap-2">
                <Truck className="w-5 h-5 text-[var(--gold)] stroke-[1.2]" />
                <span className="text-[9px] uppercase tracking-widest font-semibold">Complementary Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <RotateCcw className="w-5 h-5 text-[var(--gold)] stroke-[1.2]" />
                <span className="text-[9px] uppercase tracking-widest font-semibold">30-day Free Return</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[var(--gold)] stroke-[1.2]" />
                <span className="text-[9px] uppercase tracking-widest font-semibold">Lifetime Guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Editorial Tabs Panel */}
        <div className="mt-20 border-t border-[var(--luxury-border)] pt-10">
          <div className="flex border-b border-[var(--luxury-border)] text-xs tracking-widest font-medium uppercase text-neutral-400 mb-8 overflow-x-auto no-scrollbar">
            {[
              { id: 'details', label: 'Editorial Description' },
              { id: 'specs', label: 'Technical Details' },
              { id: 'shipping', label: 'Shipping & Returns' },
              { id: 'reviews', label: `Reviews (${product.reviewsCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 px-6 border-b transition-colors uppercase whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'border-black dark:border-white text-primary font-semibold' 
                    : 'border-transparent hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <ScrollReveal direction="none" className="min-h-[200px]">
            {activeTab === 'details' && (
              <div className="max-w-3xl text-sm font-light text-neutral-600 dark:text-neutral-300 leading-relaxed flex flex-col gap-4">
                <p>{product.longDescription}</p>
                <h4 className="text-[10px] uppercase font-bold text-primary tracking-widest mt-4">Key Features</h4>
                <ul className="list-disc pl-5 flex flex-col gap-2">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="tracking-wide">{detail}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-2xl">
                <table className="w-full text-xs font-light text-neutral-600 dark:text-neutral-300">
                  <tbody>
                    {product.specifications.map((spec, idx) => (
                      <tr key={idx} className="border-b border-neutral-100 dark:border-neutral-800/80">
                        <td className="py-4 font-semibold text-primary uppercase tracking-widest w-1/3">{spec.label}</td>
                        <td className="py-4 tracking-wide">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="max-w-3xl text-sm font-light text-neutral-600 dark:text-neutral-300 leading-relaxed flex flex-col gap-4">
                <p>
                  <strong>Delivery</strong>: Complementary standard shipping is applied to all domestic orders over $500. Orders are processed within 1-2 business days, and deliveries take approximately 3-5 business days. Express shipping options are available at checkout.
                </p>
                <p>
                  <strong>Returns</strong>: We provide a complementary 30-day return policy. Items must be returned in their original packaging, unused, and with all protective wrapping and luxury dustbags intact.
                </p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-3xl flex flex-col gap-8">
                {/* Review 1 */}
                <div className="border-b border-neutral-100 dark:border-neutral-800/80 pb-6">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-0.5 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current stroke-none" />
                        ))}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider">Aurelia R.</span>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-mono">June 18, 2026</span>
                  </div>
                  <h5 className="text-xs font-semibold mb-1 uppercase tracking-wide">Exquisite Construction</h5>
                  <p className="text-xs font-light text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    The hand stitching is completely perfect. The leather smells expensive, and it retains its architectural structure perfectly. Absolutely worth the investment.
                  </p>
                </div>
                {/* Review 2 */}
                <div className="border-b border-neutral-100 dark:border-neutral-800/80 pb-6">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-0.5 text-amber-500">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current stroke-none" />
                        ))}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider">Julien K.</span>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-mono">May 24, 2026</span>
                  </div>
                  <h5 className="text-xs font-semibold mb-1 uppercase tracking-wide">Stunning Minimalist Design</h5>
                  <p className="text-xs font-light text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    Love the aesthetic, matches my Saint Laurent coat perfectly. Docked one star because shipping took 4 days instead of 3, but the accessory itself is flawless.
                  </p>
                </div>
              </div>
            )}
          </ScrollReveal>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-[var(--luxury-border)] pt-16">
            <ScrollReveal className="mb-12">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
                You May Also Covet
              </span>
              <h2 className="text-2xl font-light text-serif tracking-wide mt-2 text-primary">
                Related Products
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, idx) => (
                <ScrollReveal key={p.id} direction="up" delay={idx * 0.1}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
