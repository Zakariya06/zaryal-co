'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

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

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <footer className="bg-white dark:bg-black border-t border-[var(--luxury-border)] transition-all duration-500 pt-20 pb-10 text-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          
          {/* Column 1: Brand Info & Shop */}
          <div className="flex flex-col gap-4">
            <span className="text-lg font-light text-serif tracking-[0.4em]">
              ZARYAL_CO
            </span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-xs mt-2">
              An architectural exploration of everyday fashion accessory design. Pure craftsmanship, minimal lines, and quiet luxury.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="hover:text-[var(--gold)] transition-colors" aria-label="Instagram">
                <InstagramIcon className="w-4 h-4 stroke-[1.2]" />
              </a>
              <a href="#" className="hover:text-[var(--gold)] transition-colors" aria-label="Twitter">
                <TwitterIcon className="w-4 h-4 stroke-[1.2]" />
              </a>
              <a href="#" className="hover:text-[var(--gold)] transition-colors" aria-label="Facebook">
                <FacebookIcon className="w-4 h-4 stroke-[1.2]" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-400">
              Shop Collections
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-light text-neutral-600 dark:text-neutral-300">
              <li>
                <Link href="/shop?category=Bags" className="hover:text-[var(--gold)] transition-colors">
                  Premium Bags
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Sunglasses" className="hover:text-[var(--gold)] transition-colors">
                  Sunglasses
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Watches" className="hover:text-[var(--gold)] transition-colors">
                  Watches
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Perfumes" className="hover:text-[var(--gold)] transition-colors">
                  Perfumes
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Jewelry" className="hover:text-[var(--gold)] transition-colors">
                  Jewelry
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-400">
              The Brand
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-light text-neutral-600 dark:text-neutral-300">
              <li>
                <Link href="/about" className="hover:text-[var(--gold)] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/about#sustainability" className="hover:text-[var(--gold)] transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/about#craftsmanship" className="hover:text-[var(--gold)] transition-colors">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--gold)] transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-400">
              Newsletter
            </h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Subscribe to receive updates on editorial capsules, private previews, and exclusive online collections.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Enter email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] text-primary transition-all duration-300 placeholder:text-neutral-400 font-light tracking-wide uppercase"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-[var(--gold)] transition-colors"
                aria-label="Subscribe email"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.2]" />
              </button>
            </form>
            {submitted && (
              <p className="text-[10px] font-medium text-[var(--gold)] tracking-widest uppercase animate-fade-in">
                Thank you. Welcome to Zaryal_Co.
              </p>
            )}
          </div>
        </div>

        {/* Bottom copyright info */}
        <div className="border-t border-[var(--luxury-border)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-light tracking-widest text-neutral-400 uppercase">
          <p>© {new Date().getFullYear()} Zaryal_Co. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[var(--gold)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--gold)] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[var(--gold)] transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
