"use client";

import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice, getWhatsAppUrl } from "@/lib/utils";

export default function BundleSection() {
  const { plushe, silkDrip, bundle } = siteConfig.products;

  return (
    <section id="shop" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-plushe-blush/50 via-cream-ivory to-soft-lilac/30">
      <div className="absolute top-20 -right-20 w-80 h-80 bg-electric-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-60 h-60 bg-orchid-purple/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            Why Choose Just One?
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-vellure-text-secondary text-lg max-w-xl mx-auto"
          >
            Love the Vellure aesthetic? Explore the complete launch collection.
          </m.p>
        </div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-white rounded-3xl shadow-xl shadow-electric-pink/10 border border-electric-pink/10 overflow-hidden"
        >
          {/* Top gradient bar */}
          <div className="h-2 bg-gradient-to-r from-plushe-pink via-electric-pink to-orchid-purple" />

          <div className="p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Plushe mini */}
              <div className="text-center">
                <div className="w-24 h-24 mx-auto rounded-2xl shadow-lg shadow-plushe-pink/20 overflow-hidden mb-4">
                  <img
                    src={asset("/images/product-plushe-concept.webp")}
                    alt="Concept packaging for the Vellure oral syrup jar"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-deep-plum">{plushe.name}</h3>
                <p className="text-plushe-raspberry text-sm italic">{plushe.tagline}</p>
                <p className="text-vellure-text-secondary text-lg font-semibold mt-2">
                  {formatPrice(plushe.priceNumeric || plushe.price)}
                </p>
              </div>

              {/* Plus sign */}
              <div className="flex justify-center">
                <div className="w-12 h-12 rounded-full bg-honey-gold/20 flex items-center justify-center">
                  <span className="text-honey-gold text-2xl font-bold">+</span>
                </div>
              </div>

              {/* Silk Drip mini */}
              <div className="text-center">
                <div className="w-24 h-24 mx-auto rounded-2xl shadow-lg shadow-orchid-purple/20 overflow-hidden mb-4">
                  <img
                    src={asset("/images/product-silkdrip-concept.webp")}
                    alt="Concept packaging for the Vellure oral syrup bottle"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-deep-plum">{silkDrip.name}</h3>
                <p className="text-orchid-purple text-sm italic">{silkDrip.tagline}</p>
                <p className="text-vellure-text-secondary text-lg font-semibold mt-2">
                  {formatPrice(silkDrip.priceNumeric || silkDrip.price)}
                </p>
              </div>
            </div>

            {/* Bundle pricing */}
            <div className="mt-10 pt-8 border-t border-gray-100 text-center">
              <p className="text-sm text-vellure-text-secondary uppercase tracking-wider mb-2">
                The Vellure Duo
              </p>
              <p className="font-display text-3xl md:text-4xl font-bold text-deep-plum mb-2">
                {formatPrice(bundle.priceNumeric || bundle.price)}
              </p>
              {bundle.savings && !bundle.savings.startsWith("[") && (
                <p className="text-electric-pink font-semibold text-sm mb-6">
                  Save {bundle.savings}
                </p>
              )}

              <div className="mt-4 p-4 bg-honey-gold/10 rounded-xl border border-honey-gold/20 max-w-md mx-auto mb-8">
                <p className="text-xs text-vellure-text-secondary leading-relaxed">
                  This is a shopping bundle. It does not imply that both products
                  should be taken at the same time. Please review the product
                  information and dosage for each item separately.
                </p>
                <p className="mt-2 text-xs text-vellure-text-secondary/70 italic">
                  Packaging shown is a concept rendering and may differ from the
                  final product.
                </p>
              </div>

              <a
                href={getWhatsAppUrl(bundle.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 bg-gradient-to-r from-electric-pink via-berry-magenta to-orchid-purple text-white font-semibold text-lg rounded-full hover:shadow-2xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-105"
              >
                Explore the Duo
              </a>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
