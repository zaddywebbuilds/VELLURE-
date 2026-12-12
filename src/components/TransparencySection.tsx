"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

type VellureProduct = {
  tagline: string;
  format: string;
  volume: string;
  ingredients: string;
  intendedUse: string;
  dosage: string;
  allergens: string;
  suitability: string;
  warnings: string;
  registration: string;
  storage: string;
  flavor: string;
  expiry: string;
};

function ProductAccordion({
  productName,
  product,
  accentColor,
}: {
  productName: string;
  product: VellureProduct;
  accentColor: string;
}) {
  const [open, setOpen] = useState(false);

  const fields = [
    { label: "Format", value: product.format },
    { label: "Volume", value: product.volume },
    { label: "Ingredients", value: product.ingredients },
    { label: "Intended use", value: product.intendedUse },
    { label: "Dosage", value: product.dosage },
    { label: "Allergens", value: product.allergens },
    { label: "Suitability", value: product.suitability },
    { label: "Warnings", value: product.warnings },
    { label: "NAFDAC registration", value: product.registration },
    { label: "Storage", value: product.storage },
    { label: "Flavour", value: product.flavor },
    { label: "Expiry", value: product.expiry },
  ];

  return (
    <div className="border border-electric-pink/10 rounded-2xl overflow-hidden bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-cream-ivory/50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl ${accentColor} flex items-center justify-center flex-shrink-0 shadow-md`}
          >
            <span className="text-white font-display text-lg font-bold">
              {productName.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="font-display text-lg md:text-xl font-bold text-deep-plum">
              {productName}
            </h3>
            <p className="text-vellure-text-secondary text-sm">{product.tagline}</p>
          </div>
        </div>
        <m.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5 text-electric-pink flex-shrink-0 ml-4"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </m.svg>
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
            <div className="px-6 md:px-8 pb-6 md:pb-8 space-y-3">
              {fields.map((f) => {
                const isPending = f.value.startsWith("[");
                return (
                  <div
                    key={f.label}
                    className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-2 border-b border-gray-100 last:border-0"
                  >
                    <span className="text-sm font-medium text-deep-plum min-w-[140px]">
                      {f.label}
                    </span>
                    <span
                      className={`text-sm leading-relaxed ${
                        isPending
                          ? "text-honey-gold bg-honey-gold/10 px-2 py-0.5 rounded-md italic inline-block"
                          : "text-vellure-text-secondary"
                      }`}
                    >
                      {isPending ? "Pending verification before launch" : f.value}
                    </span>
                  </div>
                );
              })}

              <div className="mt-4 p-4 bg-honey-gold/10 rounded-xl border border-honey-gold/20">
                <p className="text-sm text-vellure-text-secondary leading-relaxed">
                  <strong className="text-deep-plum">Note:</strong> Items marked
                  &ldquo;Pending verification&rdquo; will be updated with
                  confirmed product details before this page goes live.
                  Vellure is committed to publishing accurate, complete product
                  information.
                </p>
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
    <section className="relative py-24 md:py-32 bg-cream-ivory overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-honey-gold text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Transparency
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            Beautiful on the Outside.{" "}
            <span className="gradient-text-pink">Clear About What&apos;s Inside.</span>
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-vellure-text-secondary text-lg max-w-2xl mx-auto leading-relaxed"
          >
            You deserve to know exactly what you are buying. Click on each
            product to review its full details.
          </m.p>
        </div>

        <div className="space-y-4">
          <ProductAccordion
            productName={siteConfig.products.plushe.name}
            product={siteConfig.products.plushe}
            accentColor="bg-gradient-to-br from-plushe-pink to-plushe-raspberry"
          />
          <ProductAccordion
            productName={siteConfig.products.silkDrip.name}
            product={siteConfig.products.silkDrip}
            accentColor="bg-gradient-to-br from-orchid-purple to-silk-violet"
          />
        </div>
      </div>
    </section>
  );
}
