'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function About() {
  const team = [
    {
      name: "Aurelia Vane",
      role: "Founder & Creative Director",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "Marcus Sterling",
      role: "Head of Horology & Metals",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "Elena Rostova",
      role: "Lead Leather Artisan",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors duration-500 text-primary pb-20">
      
      {/* 1. Page Header (Editorial) */}
      <section className="py-20 md:py-28 border-b border-[var(--luxury-border)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              Since 2024
            </span>
            <h1 className="text-4xl md:text-6xl font-light text-serif tracking-wide mt-4 leading-tight">
              Quiet Luxury, <br /> Sculptural Precision.
            </h1>
            <p className="mt-8 text-sm md:text-base font-light text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Zaryal_Co was founded to challenge the paradigm of mass luxury. By prioritizing architectural lines, structural integrity, and the preservation of craft details, we construct fashion accessories that serve as timeless companions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Brand Mission (Split Visual/Text) */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <ScrollReveal direction="left" className="relative h-[400px] md:h-[550px] bg-neutral-100">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop"
              alt="Design Philosophy"
              className="w-full h-full object-cover"
            />
          </ScrollReveal>

          <div className="flex flex-col justify-center">
            <ScrollReveal direction="right">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)] mb-4 block">
                The Philosophy
              </span>
              <h2 className="text-3xl font-light text-serif tracking-wide leading-tight">
                Architectural Form <br /> Meets Daily Utility
              </h2>
              <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                Every piece in our catalog undergoes an rigorous design process. We remove the superfluous, leaving only clean geometries and rich textures. Inspired by structural modernism, Zara's quick refinement, and Apple's unyielding focus on tactile materials, Zaryal_Co creates accessories that don't shout for attention. They command it.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-6 text-xs font-light">
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-[var(--gold)]">01. Premium Raw Materials</h4>
                  <p className="mt-2 text-neutral-400">Selected Italian box calfskin, aerospace titanium, and high-concentration natural extracts.</p>
                </div>
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-[var(--gold)]">02. Restrained Branding</h4>
                  <p className="mt-2 text-neutral-400">Logos are minimized, debossed in gold leaf or entirely hidden on interior linings.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* 3. Craftsmanship Section (Full-Width Accent) */}
      <section id="craftsmanship" className="py-24 bg-neutral-50 dark:bg-neutral-950 border-y border-[var(--luxury-border)] transition-colors">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <ScrollReveal direction="up" className="flex flex-col gap-4">
            <span className="text-2xl font-light text-serif text-[var(--gold)]">01 / Handpainted Edges</span>
            <h3 className="text-lg font-light text-serif tracking-wide mt-2">Arduous Edge Lacquering</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Every leather edge on our premium bags and wallets is sanded, primed, and lacquered by hand up to six times. This ensures a durable, smooth seal that prevents fraying and guarantees longevity.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1} className="flex flex-col gap-4">
            <span className="text-2xl font-light text-serif text-[var(--gold)]">02 / Swiss Calibers</span>
            <h3 className="text-lg font-light text-serif tracking-wide mt-2">Mechanical Integrity</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Our watches do not contain quartz crystals. They rely on high-precision mechanical self-winding movements engineered in Switzerland, celebrating the timeless art of traditional watchmaking.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2} className="flex flex-col gap-4">
            <span className="text-2xl font-light text-serif text-[var(--gold)]">03 / Vermeil Jewelry</span>
            <h3 className="text-lg font-light text-serif tracking-wide mt-2">Thick Gold Plating</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              We utilize sterling silver bases electroplated with a minimum of 5 microns of 18k yellow gold. This exceeds industry standards for gold vermeil, yielding rich warm tones that resist tarnish.
            </p>
          </ScrollReveal>

        </div>
      </section>

      {/* 4. Sustainability Section (Centered) */}
      <section id="sustainability" className="py-20 md:py-28 max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
            Our Commitment
          </span>
          <h2 className="text-3xl font-light text-serif tracking-wide mt-3">
            Sustaining Luxury
          </h2>
          <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-2xl mx-auto">
            True luxury should never come at the expense of our planet. Zaryal_Co sources 100% of its leathers from Gold-certified tanneries belonging to the Leather Working Group (LWG), which enforce strict water recycling and carbon footprint limits. Our packaging is constructed entirely from FSC-certified recycled papers and organic cotton dustbags. We produce in small numbered capsules to eliminate overstock and waste.
          </p>
        </ScrollReveal>
      </section>

      {/* 5. Team Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-950 border-t border-[var(--luxury-border)] transition-colors">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              The Creators
            </span>
            <h2 className="text-3xl font-light text-serif tracking-wide mt-2">
              Atelier Artisans
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <ScrollReveal
                key={member.name}
                direction="up"
                delay={idx * 0.1}
                className="group relative flex flex-col items-center bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] p-6 text-center"
              >
                <div className="relative w-40 h-40 rounded-full overflow-hidden bg-neutral-100 mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-base font-medium tracking-wide">{member.name}</h3>
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mt-1">
                  {member.role}
                </span>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
