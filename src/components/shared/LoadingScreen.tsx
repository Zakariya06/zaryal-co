'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Elegant loading screen auto-fades after 1.8 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white"
        >
          <div className="flex flex-col items-center max-w-xs px-4">
            {/* Minimalist Premium brand logo */}
            <motion.h1
              initial={{ letterSpacing: '0.2em', opacity: 0 }}
              animate={{ letterSpacing: '0.5em', opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-4xl font-light text-serif tracking-widest text-white text-center select-none"
            >
              ZARYAL_CO
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.5, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-3 text-[10px] tracking-[0.3em] uppercase text-gray-400 text-serif text-center"
            >
              Quiet Luxury Accessories
            </motion.p>

            {/* Elegant luxury loading indicator */}
            <div className="relative w-40 h-[1px] bg-neutral-800 mt-10 overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-full bg-[var(--gold)] animate-loading" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
