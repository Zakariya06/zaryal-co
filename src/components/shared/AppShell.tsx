'use client';

import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import SlideOutCart from '../cart/SlideOutCart';
import LoadingScreen from './LoadingScreen';

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <SlideOutCart />
      <main className="flex-grow pt-[72px] md:pt-[88px]">
        {children}
      </main>
      <Footer />
    </>
  );
}
