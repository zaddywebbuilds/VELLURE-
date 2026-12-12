"use client";

import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice } from "@/lib/utils";

export default function BundleSection() {
  const { set } = siteConfig.products;

  return (
    <section
      id="shop"
      className="relative py-10 md:py-14 overflow-hidden bg-gradient-to-br from-plushe-blush/50 via-cream-ivory to-soft-lilac/30 scroll-mt-24"
    >
      <div className="absolute top-16 -right-20 w-72 h-72 bg-electric-pink/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <p className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            The price
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-deep-plum leading-tight">
            One set. Both products.
          </h2>
        </div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="relative bg-white rounded-3xl shadow-xl shadow-electric-pink/10 border border-electric-pink/10 overflow-hidden"
        >
          <div className="h-2 bg-gradient-to-r from-plushe-pink via-electric-pink to-orchid-purple" />

          <div className="p-5 sm:p-8 grid sm:grid-cols-2 gap-6 items-center">
            {/* Source image is ~328px wide, so it is shown near native size. */}
            <img
              src={asset("/images/collection-pair-concept.webp")}
              alt="The Vellure set: Plushé and Silk Drip together"
              loading="lazy"
              width={328}
              height={307}
              className="w-full max-w-[260px] mx-auto h-auto rounded-2xl shadow-lg shadow-electric-pink/15"
            />

            <div className="text-center sm:text-left">
              <p className="text-sm text-vellure-text-secondary uppercase tracking-wider mb-1">
                {set.name}
              </p>
              <p className="font-display text-4xl font-bold text-deep-plum mb-1">
                {formatPrice(set.price)}
              </p>
              <p className="text-vellure-text-secondary mb-5">
                {set.contents}
              </p>

              <a
                href="#order"
                className="inline-block w-full px-8 py-4 text-center bg-gradient-to-r from-electric-pink via-berry-magenta to-orchid-purple text-white font-bold rounded-full hover:shadow-2xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-[1.02]"
              >
                PLACE YOUR ORDER
              </a>

              <p className="mt-3 text-xs text-vellure-text-secondary">
                Delivery quoted separately before you pay.
              </p>
            </div>
          </div>

          <div className="px-5 sm:px-8 pb-6">
            <div className="p-4 bg-honey-gold/10 rounded-xl border border-honey-gold/20">
              <p className="text-xs text-vellure-text-secondary leading-relaxed">
                {set.description}
              </p>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
