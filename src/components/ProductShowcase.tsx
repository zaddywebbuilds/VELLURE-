"use client";

import { m } from "framer-motion";
import type { VellureProduct } from "@/lib/siteConfig";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice } from "@/lib/utils";

type Theme = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  accent: string;
  bar: string;
  cardBg: string;
};

const themes: Record<VellureProduct["key"], Theme> = {
  plushe: {
    image: "/images/compare-plushe.webp",
    imageAlt: "Plushé jar on pink satin",
    eyebrow: "The jar",
    accent: "text-plushe-raspberry",
    bar: "from-plushe-pink to-plushe-raspberry",
    cardBg: "from-plushe-blush to-white",
  },
  silkDrip: {
    image: "/images/compare-silkdrip.webp",
    imageAlt: "Silk Drip bottle on purple satin",
    eyebrow: "The bottle",
    accent: "text-orchid-purple",
    bar: "from-orchid-purple to-silk-fuchsia",
    cardBg: "from-soft-lilac/30 to-white",
  },
};

function ProductCard({
  product,
  index,
}: {
  product: VellureProduct;
  index: number;
}) {
  const t = themes[product.key];
  const known = product.details.filter((d) => d.value !== null);

  return (
    <m.div
      id={product.key === "plushe" ? "plushe" : "silkdrip"}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${t.cardBg} border border-electric-pink/15 shadow-lg shadow-electric-pink/5 scroll-mt-24`}
    >
      <div className={`h-1.5 bg-gradient-to-r ${t.bar}`} />

      <img
        src={asset(t.image)}
        alt={t.imageAlt}
        loading="lazy"
        width={752}
        height={416}
        className="w-full h-40 sm:h-44 object-cover"
      />

      <div className="p-5 sm:p-6">
        <span
          className={`${t.accent} text-xs font-semibold tracking-[0.2em] uppercase`}
        >
          {t.eyebrow}
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-deep-plum mt-1">
          {product.name}
        </h3>
        <p className={`font-display italic ${t.accent} mb-3`}>
          {product.tagline}
        </p>

        <p className="text-vellure-text-secondary text-sm leading-relaxed mb-3">
          {product.description}
        </p>
        <p className="text-vellure-text-secondary text-sm leading-relaxed mb-4">
          {product.positioning}
        </p>

        <dl className="rounded-xl bg-white/70 border border-electric-pink/10 p-3">
          {known.map((d) => (
            <div
              key={d.label}
              className="flex justify-between items-start gap-3 py-1.5 border-b border-electric-pink/10 last:border-0"
            >
              <dt className="text-xs text-vellure-text-secondary">{d.label}</dt>
              <dd className="text-xs font-medium text-deep-plum text-right max-w-[60%]">
                {d.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </m.div>
  );
}

export default function ProductShowcase() {
  const { plushe, silkDrip } = siteConfig.products;

  return (
    <section
      id="collection"
      className="relative py-10 md:py-14 overflow-hidden bg-gradient-to-b from-cream-ivory to-white scroll-mt-24"
    >
      <div className="absolute top-10 right-0 w-72 h-72 bg-plushe-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-orchid-purple/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <p className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            What you get
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-3">
            Two products, one set.
          </h2>
          <p className="text-vellure-text-secondary text-lg max-w-2xl mx-auto">
            Plushé and Silk Drip come together for{" "}
            <strong className="text-deep-plum">
              {formatPrice(siteConfig.pricing.setPrice)}
            </strong>
            . Both are syrups you swallow. You are not choosing between them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          <ProductCard product={plushe} index={0} />
          <ProductCard product={silkDrip} index={1} />
        </div>

        <p className="text-center text-xs text-vellure-text-secondary/70 italic mt-5 max-w-2xl mx-auto">
          Ingredients, directions and registration details are not published
          here yet. Ask before ordering if you need them first, and speak to a
          pharmacist or doctor if you are pregnant, breastfeeding, taking
          medication or managing a health condition. Packaging shown is a
          concept rendering.
        </p>

        <div className="text-center mt-6">
          <a
            href="#order"
            className="inline-block px-10 py-4 bg-gradient-to-r from-electric-pink via-berry-magenta to-orchid-purple text-white font-bold rounded-full hover:shadow-xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-105"
          >
            ORDER THE SET &mdash; {formatPrice(siteConfig.pricing.setPrice)}
          </a>
        </div>
      </div>
    </section>
  );
}
