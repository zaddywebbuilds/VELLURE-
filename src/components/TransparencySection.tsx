"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import type { VellureProduct } from "@/lib/siteConfig";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice } from "@/lib/utils";

function ProductAccordion({
  product,
  accentColor,
}: {
  product: VellureProduct;
  accentColor: string;
}) {
  const [open, setOpen] = useState(false);
  const known = product.details.filter((d) => d.value !== null);

  return (
    <div className="border border-electric-pink/10 rounded-2xl overflow-hidden bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-cream-ivory/50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-10 h-10 rounded-xl ${accentColor} flex items-center justify-center shrink-0`}
          >
            <span className="text-white font-display font-bold">
              {product.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-deep-plum">
              {product.name}
            </h3>
            <p className="text-sm text-vellure-text-secondary">
              {product.tagline}
            </p>
          </div>
        </div>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`w-5 h-5 text-electric-pink shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              {known.map((d) => (
                <div
                  key={d.label}
                  className="flex justify-between items-start gap-4 py-3 border-b border-electric-pink/10 last:border-0"
                >
                  <span className="text-sm text-vellure-text-secondary">
                    {d.label}
                  </span>
                  <span className="text-sm font-medium text-deep-plum text-right max-w-[60%]">
                    {d.value}
                  </span>
                </div>
              ))}

              <div className="mt-4 p-4 rounded-xl bg-cream-ivory border border-honey-gold/20">
                <p className="text-sm text-vellure-text-secondary leading-relaxed">
                  Ingredients, directions and NAFDAC registration are not
                  published here yet. We would rather leave them out than print
                  something we cannot stand behind. Message us before you order
                  if you need these details first.
                </p>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-xl font-bold text-deep-plum">
                  {formatPrice(product.price)}
                </span>
                <a
                  href="#order"
                  className="px-6 py-2.5 bg-gradient-to-r from-electric-pink to-berry-magenta text-white text-sm font-bold rounded-full hover:shadow-lg transition"
                >
                  ORDER {product.name}
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TransparencySection() {
  return (
    <section className="relative py-12 md:py-16 bg-cream-ivory overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-honey-gold text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Straight talk
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            What we know, and{" "}
            <span className="gradient-text-pink">what we don&apos;t.</span>
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-vellure-text-secondary text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Plenty of brands fill this space with impressive-sounding detail.
            We would rather show you exactly where we stand.
          </m.p>
        </div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="mb-8 rounded-3xl overflow-hidden shadow-xl shadow-electric-pink/10"
        >
          <img
            src={asset("/images/transparency-duo.webp")}
            alt="Plushé and Silk Drip displayed together"
            loading="lazy"
            width={752}
            height={416}
            className="w-full h-48 sm:h-64 md:h-72 object-cover"
          />
        </m.div>

        <div className="space-y-4">
          <ProductAccordion
            product={siteConfig.products.plushe}
            accentColor="bg-gradient-to-br from-plushe-pink to-plushe-raspberry"
          />
          <ProductAccordion
            product={siteConfig.products.silkDrip}
            accentColor="bg-gradient-to-br from-orchid-purple to-silk-violet"
          />
        </div>
      </div>
    </section>
  );
}
