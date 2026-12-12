"use client";

import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice } from "@/lib/utils";

export default function BundleSection() {
  const { plushe, silkDrip, bundle } = siteConfig.products;

  return (
    <section
      id="shop"
      className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-plushe-blush/50 via-cream-ivory to-soft-lilac/30 scroll-mt-28"
    >
      <div className="absolute top-20 -right-20 w-80 h-80 bg-electric-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-60 h-60 bg-orchid-purple/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            Want both?
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-vellure-text-secondary text-lg max-w-xl mx-auto"
          >
            Order Plushé and Silk Drip together and we will send them in one
            parcel.
          </m.p>
        </div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8 }}
          className="relative bg-white rounded-3xl shadow-xl shadow-electric-pink/10 border border-electric-pink/10 overflow-hidden"
        >
          <div className="h-2 bg-gradient-to-r from-plushe-pink via-electric-pink to-orchid-purple" />

          {/* The source image is only ~328px wide, so it is shown near its
              native size rather than stretched across the card. */}
          <div className="flex justify-center pt-8 md:pt-10">
            <img
              src={asset("/images/collection-pair-concept.webp")}
              alt="The Vellure duo, Plushé and Silk Drip, shown together"
              loading="lazy"
              width={328}
              height={307}
              className="w-56 sm:w-64 h-auto rounded-2xl shadow-lg shadow-electric-pink/15"
            />
          </div>

          <div className="p-6 sm:p-8 md:p-10 pt-6 md:pt-8">
            <div className="grid grid-cols-3 gap-4 items-center mb-8">
              <div className="text-center">
                <h3 className="font-display text-base sm:text-lg font-bold text-deep-plum">
                  {plushe.name}
                </h3>
                <p className="text-vellure-text-secondary font-semibold mt-1">
                  {formatPrice(plushe.price)}
                </p>
              </div>

              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-full bg-honey-gold/20 flex items-center justify-center">
                  <span className="text-honey-gold text-xl font-bold">+</span>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-display text-base sm:text-lg font-bold text-deep-plum">
                  {silkDrip.name}
                </h3>
                <p className="text-vellure-text-secondary font-semibold mt-1">
                  {formatPrice(silkDrip.price)}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-electric-pink/10 text-center">
              <p className="text-sm text-vellure-text-secondary uppercase tracking-wider mb-2">
                {bundle.name}
              </p>
              <p className="font-display text-4xl font-bold text-deep-plum mb-6">
                {formatPrice(bundle.price)}
              </p>

              <a
                href="#order"
                className="inline-block w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-electric-pink via-berry-magenta to-orchid-purple text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-[1.02]"
              >
                ORDER THE VELLURE DUO &mdash; {formatPrice(bundle.price)}
              </a>

              <div className="mt-6 p-4 bg-honey-gold/10 rounded-xl border border-honey-gold/20 max-w-md mx-auto text-left">
                <p className="text-xs text-vellure-text-secondary leading-relaxed">
                  {bundle.description}
                </p>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
