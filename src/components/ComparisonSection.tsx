"use client";

import type { ReactNode } from "react";
import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

export default function ComparisonSection() {
  const { plushe, silkDrip } = siteConfig.products;

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-cream-ivory to-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            Two Personalities. One Vellure.
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-vellure-text-secondary text-lg max-w-xl mx-auto"
          >
            Each product has its own character. Here is how they compare.
          </m.p>
        </div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-6 md:gap-0"
        >
          {/* Plushe column */}
          <div className="relative bg-gradient-to-br from-plushe-blush to-white rounded-3xl md:rounded-r-none p-8 md:p-10 border border-plushe-pink/20">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-plushe-pink to-plushe-raspberry rounded-t-3xl md:rounded-tr-none" />

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-plushe-pink to-plushe-raspberry flex items-center justify-center mb-6 shadow-lg shadow-plushe-pink/20">
              <span className="text-white font-display text-2xl font-bold">P</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-deep-plum mb-1">
              {plushe.name}
            </h3>
            <p className="font-display text-sm italic text-plushe-raspberry mb-6">
              {plushe.tagline}
            </p>

            <ul className="space-y-4">
              <CompareRow icon="palette" text="Pink, peach and golden aesthetic" />
              <CompareRow icon="heart" text="Soft, romantic personality" />
              <CompareRow icon="droplet" text="Oral syrup (jar format)" />
              <CompareRow icon="info" text="Product benefits pending verification" pending />
            </ul>
          </div>

          {/* Silk Drip column */}
          <div className="relative bg-gradient-to-br from-soft-lilac/30 to-white rounded-3xl md:rounded-l-none p-8 md:p-10 border border-orchid-purple/20 md:border-l-0">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orchid-purple to-silk-fuchsia rounded-t-3xl md:rounded-tl-none" />

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orchid-purple to-silk-violet flex items-center justify-center mb-6 shadow-lg shadow-orchid-purple/20">
              <span className="text-white font-display text-2xl font-bold">S</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-deep-plum mb-1">
              {silkDrip.name}
            </h3>
            <p className="font-display text-sm italic text-orchid-purple mb-6">
              {silkDrip.tagline}
            </p>

            <ul className="space-y-4">
              <CompareRow icon="palette" text="Purple, fuchsia and violet aesthetic" />
              <CompareRow icon="zap" text="Bold, flowing personality" />
              <CompareRow icon="droplet" text="Oral syrup (bottle format)" />
              <CompareRow icon="info" text="Product benefits pending verification" pending />
            </ul>
          </div>
        </m.div>
      </div>
    </section>
  );
}

function CompareRow({ icon, text, pending }: { icon: string; text: string; pending?: boolean }) {
  const iconMap: Record<string, ReactNode> = {
    palette: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="8" r="1.5" fill="currentColor" />
        <circle cx="8" cy="12" r="1.5" fill="currentColor" />
        <circle cx="16" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    zap: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    droplet: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    info: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  };

  return (
    <li className="flex items-start gap-3">
      <span className={`flex-shrink-0 mt-0.5 ${pending ? "text-honey-gold/70" : "text-electric-pink"}`}>
        {iconMap[icon]}
      </span>
      <span className={`text-sm leading-relaxed ${pending ? "text-honey-gold/70 italic" : "text-vellure-text-secondary"}`}>
        {text}
      </span>
    </li>
  );
}
