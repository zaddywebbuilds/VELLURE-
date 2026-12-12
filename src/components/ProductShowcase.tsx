"use client";

import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice, getWhatsAppUrl } from "@/lib/utils";

function InfoRow({ label, value }: { label: string; value: string }) {
  const isPending = value.startsWith("[");
  return (
    <div className="flex justify-between items-start py-2.5 border-b border-white/10 last:border-0">
      <span className="text-white/60 text-sm">{label}</span>
      <span className={`text-sm font-medium text-right max-w-[55%] ${isPending ? "text-honey-gold/70 italic" : "text-white"}`}>
        {isPending ? "Pending verification" : value}
      </span>
    </div>
  );
}

export default function ProductShowcase() {
  const { plushe, silkDrip } = siteConfig.products;

  return (
    <section id="collection" className="relative py-24 md:py-32 overflow-hidden">
      {/* Plushe product */}
      <div id="plushe" className="relative mb-20 md:mb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-plushe-pink/20 via-plushe-raspberry/10 to-plushe-peach/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-plushe-pink/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-honey-gold/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Product image */}
            <m.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-plushe-pink/30 to-honey-gold/20 rounded-3xl blur-3xl scale-110" />
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl shadow-2xl shadow-plushe-pink/30 overflow-hidden">
                  <img
                    src={asset("/images/product-plushe-concept.webp")}
                    alt="Concept packaging for the Vellure oral syrup jar"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-honey-gold/60 rounded-full animate-float" />
                <div className="absolute -bottom-6 -left-6 w-6 h-6 bg-plushe-peach/60 rounded-full animate-float-delayed" />
              </div>
            </m.div>

            {/* Product info */}
            <m.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <span className="text-plushe-raspberry text-sm font-semibold tracking-[0.25em] uppercase">
                Vellure Collection
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-deep-plum mt-2 mb-2">
                {plushe.name}
              </h2>
              <p className="font-display text-xl italic text-plushe-raspberry mb-6">
                {plushe.tagline}
              </p>
              <p className="text-vellure-text-secondary text-lg leading-relaxed mb-8">
                {plushe.description}
              </p>

              <div className="bg-deep-plum/90 backdrop-blur-sm rounded-2xl p-6 mb-8">
                <h3 className="text-honey-gold text-sm font-semibold tracking-wider uppercase mb-4">
                  Product Information
                </h3>
                <InfoRow label="Format" value={plushe.format} />
                <InfoRow label="Volume" value={plushe.volume} />
                <InfoRow label="Ingredients" value={plushe.ingredients} />
                <InfoRow label="Intended use" value={plushe.intendedUse} />
                <InfoRow label="Dosage" value={plushe.dosage} />
                <InfoRow label="Price" value={formatPrice(plushe.priceNumeric || plushe.price)} />
                <InfoRow label="Registration" value={plushe.registration} />
              </div>

              <p className="text-xs text-vellure-text-secondary/60 italic mb-6">
                Packaging shown is a concept rendering and may differ from the final product.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={getWhatsAppUrl(plushe.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-plushe-pink to-plushe-raspberry text-white font-semibold rounded-full hover:shadow-xl hover:shadow-plushe-pink/30 transition-all duration-300 hover:scale-105 text-center"
                >
                  Discover {plushe.name}
                </a>
                <a
                  href={getWhatsAppUrl(plushe.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border-2 border-plushe-raspberry/30 text-plushe-raspberry font-semibold rounded-full hover:bg-plushe-raspberry/5 transition-all duration-300 text-center"
                >
                  Ask a Question
                </a>
              </div>
            </m.div>
          </div>
        </div>
      </div>

      {/* Silk Drip product */}
      <div id="silkdrip" className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-silk-violet/20 via-orchid-purple/10 to-silk-fuchsia/10" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-orchid-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-silk-fuchsia/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Product info (reversed order on desktop) */}
            <m.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="order-2 lg:order-1"
            >
              <span className="text-orchid-purple text-sm font-semibold tracking-[0.25em] uppercase">
                Vellure Collection
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-deep-plum mt-2 mb-2">
                {silkDrip.name}
              </h2>
              <p className="font-display text-xl italic text-orchid-purple mb-6">
                {silkDrip.tagline}
              </p>
              <p className="text-vellure-text-secondary text-lg leading-relaxed mb-8">
                {silkDrip.description}
              </p>

              <div className="bg-silk-violet/90 backdrop-blur-sm rounded-2xl p-6 mb-8">
                <h3 className="text-honey-gold text-sm font-semibold tracking-wider uppercase mb-4">
                  Product Information
                </h3>
                <InfoRow label="Format" value={silkDrip.format} />
                <InfoRow label="Volume" value={silkDrip.volume} />
                <InfoRow label="Ingredients" value={silkDrip.ingredients} />
                <InfoRow label="Intended use" value={silkDrip.intendedUse} />
                <InfoRow label="Dosage" value={silkDrip.dosage} />
                <InfoRow label="Price" value={formatPrice(silkDrip.priceNumeric || silkDrip.price)} />
                <InfoRow label="Registration" value={silkDrip.registration} />
              </div>

              <p className="text-xs text-vellure-text-secondary/60 italic mb-6">
                Packaging shown is a concept rendering and may differ from the final product.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={getWhatsAppUrl(silkDrip.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-orchid-purple to-silk-fuchsia text-white font-semibold rounded-full hover:shadow-xl hover:shadow-orchid-purple/30 transition-all duration-300 hover:scale-105 text-center"
                >
                  Discover {silkDrip.name}
                </a>
                <a
                  href={getWhatsAppUrl(silkDrip.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border-2 border-orchid-purple/30 text-orchid-purple font-semibold rounded-full hover:bg-orchid-purple/5 transition-all duration-300 text-center"
                >
                  Ask a Question
                </a>
              </div>
            </m.div>

            {/* Product image */}
            <m.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center order-1 lg:order-2"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orchid-purple/30 to-silk-fuchsia/20 rounded-3xl blur-3xl scale-110" />
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl shadow-2xl shadow-orchid-purple/30 overflow-hidden">
                  <img
                    src={asset("/images/product-silkdrip-concept.webp")}
                    alt="Concept packaging for the Vellure oral syrup bottle"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -left-4 w-6 h-6 bg-soft-lilac/60 rounded-full animate-float" />
                <div className="absolute -bottom-6 -right-6 w-8 h-8 bg-silk-fuchsia/40 rounded-full animate-float-delayed" />
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
