'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/shared/ScrollReveal';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Home() {
  // Filter products for homepage sections
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const trending = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);

  const categories = [
    {
      name: "Bags",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
      count: "3 items",
    },
    {
      name: "Sunglasses",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop",
      count: "2 items",
    },
    {
      name: "Watches",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
      count: "2 items",
    },
    {
      name: "Jewelry",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
      count: "2 items",
    },
  ];

  const testimonials = [
    {
      quote: "Zaryal_Co redefines the landscape of modern accessories. A masterclass in sculptural minimalism and pure craftsmanship.",
      author: "Vogue Magazine",
      rating: 5,
    },
    {
      quote: "The Swiss automatic watches feel remarkably expensive yet restrained. Quiet luxury at its absolute peak.",
      author: "GQ Editorial",
      rating: 5,
    },
    {
      quote: "Unparalleled leather feel. Their Signature Grain Leather Tote has become my daily architectural companion.",
      author: "Harper's Bazaar",
      rating: 5,
    },
  ];

  const instagramPosts = [
    "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop",
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      
      {/* 1. Full-Screen Parallax Hero Section */}
      <section className="relative h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] w-full flex items-center justify-center overflow-hidden bg-neutral-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600&auto=format&fit=crop"
            alt="Zaryal Co editorial background"
            className="w-full h-full object-cover object-center opacity-70 scale-105 transition-transform duration-[4000ms] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.1em', y: 15 }}
            animate={{ opacity: 0.8, letterSpacing: '0.4em', y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-[9px] md:text-xs font-semibold uppercase text-[var(--gold)] mb-4"
          >
            Aurelia Winter Capsule
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-light text-serif tracking-wide leading-tight"
          >
            Elevate Your <br className="hidden sm:inline" /> Everyday Style.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="mt-6 text-xs md:text-sm font-light tracking-[0.15em] max-w-md text-neutral-200 uppercase"
          >
            Sculptural designs, premium calfskin, and Swiss mechanics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10"
          >
            <Link
              href="/shop"
              className="bg-white text-black hover:bg-[var(--gold)] hover:text-white text-xs font-semibold tracking-[0.25em] uppercase px-8 py-4 transition-all duration-300 shadow-lg flex items-center gap-3"
            >
              Shop Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Dynamic bottom indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-[9px] tracking-[0.25em] uppercase">
          <span className="animate-bounce">↓</span>Scroll down
        </div>
      </section>

      {/* 2. Featured Categories Section */}
      <section className="py-20 md:py-28 bg-[var(--soft-gray)] dark:bg-neutral-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
                  Architectural Lines
                </span>
                <h2 className="text-3xl font-light text-serif tracking-wide mt-2 text-primary">
                  Featured Categories
                </h2>
              </div>
              <Link
                href="/shop"
                className="mt-4 md:mt-0 text-xs font-semibold tracking-widest text-primary hover:text-[var(--gold)] uppercase flex items-center gap-2 group"
              >
                Browse All Items <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <ScrollReveal
                key={cat.name}
                direction="up"
                delay={idx * 0.1}
                className="group relative h-96 overflow-hidden cursor-pointer bg-neutral-200"
              >
                <Link href={`/shop?category=${cat.name}`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity group-hover:from-black/85" />
                  
                  <div className="absolute bottom-6 left-6 text-white flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-neutral-300 font-medium">
                      {cat.count}
                    </span>
                    <h3 className="text-lg font-light text-serif tracking-wider mt-1">
                      {cat.name}
                    </h3>
                    
                    {/* Hover gold underline link indicator */}
                    <span className="mt-3 text-[10px] tracking-widest uppercase font-semibold text-[var(--gold)] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Best Sellers Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-neutral-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
                Most Coveted
              </span>
              <h2 className="text-3xl font-light text-serif tracking-wide mt-2 text-primary">
                The Best Sellers
              </h2>
              <div className="w-12 h-[1px] bg-[var(--gold)] mx-auto mt-4" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product, idx) => (
              <ScrollReveal key={product.id} direction="up" delay={idx * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Luxury Collections / Limited Edition Split Banner */}
      <section className="relative bg-black text-white py-20 md:py-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          
          {/* Left Visual */}
          <ScrollReveal direction="left" className="relative h-[450px] md:h-[650px] w-full bg-neutral-900">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
              alt="The Atemporal Watch Series"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
          </ScrollReveal>

          {/* Right Content */}
          <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
            <ScrollReveal direction="right">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)] mb-4 block">
                Exclusive Release
              </span>
              <h2 className="text-3xl md:text-5xl font-light text-serif tracking-wide leading-tight">
                The Atemporal <br /> Gold Chrono
              </h2>
              <p className="mt-6 text-sm text-neutral-400 font-light leading-relaxed max-w-md">
                Hand-assembled in Geneva, Switzerland, featuring a genuine alligator strap, sapphire crystal glass, and a mechanical self-winding rotor plated in 24-karat gold. Limitless precision, limited to exactly 100 units worldwide.
              </p>
              
              <div className="mt-8 flex items-center gap-6">
                <div>
                  <span className="block text-2xl font-semibold text-[var(--gold)]">$2,450</span>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Retail Release</span>
                </div>
                <div className="w-[1px] h-10 bg-neutral-800" />
                <div>
                  <span className="block text-lg font-light text-neutral-300">Remaining</span>
                  <span className="text-[10px] text-emerald-500 uppercase tracking-widest font-semibold">Low Stock (2 Left)</span>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/product/watch-atemporal-gold"
                  className="inline-block border border-white text-white hover:bg-white hover:text-black text-xs font-semibold tracking-widest uppercase px-8 py-4 transition-all duration-300"
                >
                  Acquire Timepiece
                </Link>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* 5. New Arrivals Section */}
      <section className="py-20 md:py-28 bg-[var(--soft-gray)] dark:bg-neutral-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
                Latest Additions
              </span>
              <h2 className="text-3xl font-light text-serif tracking-wide mt-2 text-primary">
                New Arrivals
              </h2>
              <div className="w-12 h-[1px] bg-[var(--gold)] mx-auto mt-4" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product, idx) => (
              <ScrollReveal key={product.id} direction="up" delay={idx * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Creative Philosophy Quote Section */}
      <section className="py-24 bg-white dark:bg-neutral-900 border-y border-[var(--luxury-border)] transition-colors duration-500">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-neutral-400 block mb-6">Our Philosophy</span>
            <p className="text-2xl md:text-3xl font-light text-serif italic tracking-wide text-primary leading-relaxed">
              "We believe that premium craftsmanship is not about speed; it is about the preservation of detail. Modern aesthetics should whisper, not shout."
            </p>
            <span className="block mt-6 text-xs tracking-widest uppercase font-semibold text-[var(--gold)]">
              — Aurelia Vane, Creative Director
            </span>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Editorial Testimonials */}
      <section className="py-20 md:py-28 bg-white dark:bg-neutral-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {testimonials.map((test, idx) => (
              <ScrollReveal
                key={test.author}
                direction="up"
                delay={idx * 0.1}
                className="flex flex-col justify-between border-t border-[var(--luxury-border)] pt-8"
              >
                <div>
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                    ))}
                  </div>
                  <p className="text-sm font-light text-neutral-600 dark:text-neutral-300 leading-relaxed italic">
                    "{test.quote}"
                  </p>
                </div>
                <span className="block mt-6 text-[10px] tracking-widest uppercase font-semibold text-primary">
                  — {test.author}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Instagram Editorial Gallery */}
      <section className="py-12 border-t border-[var(--luxury-border)] bg-[var(--soft-gray)] dark:bg-neutral-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="text-center mb-10">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              Social Curation
            </span>
            <h2 className="text-xl font-light text-serif mt-1 text-primary">
              Instagram @Zaryal_Co
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post, idx) => (
              <ScrollReveal
                key={idx}
                direction="up"
                delay={idx * 0.05}
                className="group relative aspect-square overflow-hidden bg-neutral-200 cursor-pointer"
              >
                <img
                  src={post}
                  alt={`Zaryal Co Instagram post ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                  <InstagramIcon className="w-6 h-6 stroke-[1.2]" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
