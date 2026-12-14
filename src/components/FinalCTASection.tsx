"use client";

import { m } from "framer-motion";
import { asset, formatPrice } from "@/lib/utils";
import { siteConfig } from "@/lib/siteConfig";

export default function FinalCTASection() {
  return (
    <section className="relative py-8 md:py-10 overflow-hidden">
      {/* Rich gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-plum via-berry-magenta to-orchid-purple" />

      {/* Decorative layers */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-electric-pink/15 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-honey-gold/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sunset-coral/8 rounded-full blur-3xl animate-blob" style={{ animationDelay: "6s" }} />
      </div>

      {/* Shimmer */}
      <div className="absolute inset-0 shimmer pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-lg mx-auto mb-10 rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/15"
        >
          <img
            src={asset("/images/cta-moment.webp")}
            alt="Silk Drip bottle on violet satin"
            loading="lazy"
            width={752}
            height={416}
            className="w-full h-36 sm:h-44 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-plum/60 to-transparent" />
        </m.div>

        <m.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          You have waited long enough to feel{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-honey-gold to-sunset-coral">
            like yourself again.
          </span>
        </m.h2>

        <m.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          You have carried this quietly for months, maybe years, and you do
          not owe anybody an explanation to look into your options. Nobody
          needs to know but you. The set is ₦25,000 and contains both Plushé
          and Silk Drip. Fill in the short form and we will call you to
          confirm your total and delivery before you pay anything.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#order"
            className="px-10 py-4 bg-gradient-to-r from-honey-gold to-sunset-coral text-deep-plum font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-honey-gold/40 transition-all duration-300 hover:scale-105"
          >
            PLACE YOUR ORDER
          </a>
        </m.div>
      </div>
    </section>
  );
}
