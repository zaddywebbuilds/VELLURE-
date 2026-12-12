"use client";

import { m } from "framer-motion";
import { getWhatsAppUrl } from "@/lib/utils";

export default function FinalCTASection() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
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
        {/* Floating product icons */}
        <div className="flex justify-center gap-6 mb-10">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="animate-float"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-plushe-pink to-plushe-raspberry shadow-2xl shadow-plushe-pink/30 flex items-center justify-center">
              <span className="text-white font-display text-2xl md:text-3xl font-bold">P</span>
            </div>
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="animate-float-delayed"
          >
            <div className="w-16 h-24 md:w-20 md:h-28 rounded-2xl bg-gradient-to-br from-orchid-purple to-silk-violet shadow-2xl shadow-orchid-purple/30 flex items-center justify-center">
              <span className="text-white font-display text-2xl md:text-3xl font-bold">S</span>
            </div>
          </m.div>
        </div>

        <m.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          A Little Mystery.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-honey-gold to-sunset-coral">
            A Little Luxury.
          </span>{" "}
          All Yours.
        </m.h2>

        <m.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Your personal wellness choices are yours to make. Explore the
          collection, get the answers you need, and discover the world of
          Vellure.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#collection"
            className="px-10 py-4 bg-gradient-to-r from-honey-gold to-sunset-coral text-deep-plum font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-honey-gold/40 transition-all duration-300 hover:scale-105"
          >
            Shop Vellure
          </a>
          <a
            href={getWhatsAppUrl("Hi Vellure! I would like to learn more about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 border-2 border-white/30 text-white font-semibold text-lg rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
          >
            Chat With Us Privately
          </a>
        </m.div>
      </div>
    </section>
  );
}
