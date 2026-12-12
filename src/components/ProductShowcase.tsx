"use client";

import { m } from "framer-motion";
import type { VellureProduct } from "@/lib/siteConfig";
import { siteConfig } from "@/lib/siteConfig";
import { asset, formatPrice } from "@/lib/utils";

type Theme = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  accentText: string;
  panelBg: string;
  cardBg: string;
  button: string;
  blobOne: string;
  blobTwo: string;
};

const themes: Record<VellureProduct["key"], Theme> = {
  plushe: {
    image: "/images/product-plushe-concept.webp",
    imageAlt: "Plushé jar",
    eyebrow: "The jar",
    accentText: "text-plushe-raspberry",
    panelBg:
      "bg-gradient-to-br from-plushe-pink/20 via-plushe-raspberry/10 to-plushe-peach/20",
    cardBg: "bg-deep-plum/90",
    button: "from-plushe-pink to-plushe-raspberry",
    blobOne: "bg-plushe-pink/10",
    blobTwo: "bg-honey-gold/10",
  },
  silkDrip: {
    image: "/images/product-silkdrip-concept.webp",
    imageAlt: "Silk Drip bottle",
    eyebrow: "The bottle",
    accentText: "text-orchid-purple",
    panelBg:
      "bg-gradient-to-br from-silk-violet/20 via-orchid-purple/10 to-silk-fuchsia/10",
    cardBg: "bg-silk-violet/90",
    button: "from-orchid-purple to-silk-fuchsia",
    blobOne: "bg-orchid-purple/10",
    blobTwo: "bg-silk-fuchsia/10",
  },
};

function DetailRows({ product }: { product: VellureProduct }) {
  // Only facts the business has actually supplied are shown. Anything still
  // unconfirmed is left out rather than labelled or guessed at.
  const known = product.details.filter((d) => d.value !== null);

  return (
    <div>
      {known.map((d) => (
        <div
          key={d.label}
          className="flex justify-between items-start gap-4 py-2.5 border-b border-white/10 last:border-0"
        >
          <span className="text-white/60 text-sm">{d.label}</span>
          <span className="text-sm font-medium text-right text-white max-w-[60%]">
            {d.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProductPanel({
  product,
  reversed,
}: {
  product: VellureProduct;
  reversed: boolean;
}) {
  const t = themes[product.key];

  const visual = (
    <m.div
      initial={{ opacity: 0, x: reversed ? 40 : -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8 }}
      className={`flex justify-center ${reversed ? "order-1 lg:order-2" : ""}`}
    >
      <div className="relative">
        <div
          className={`absolute inset-0 ${t.blobOne} rounded-3xl blur-3xl scale-110`}
        />
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-3xl shadow-2xl overflow-hidden">
          <img
            src={asset(t.image)}
            alt={t.imageAlt}
            loading="lazy"
            width={328}
            height={307}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-honey-gold/60 rounded-full animate-float" />
        <div className="absolute -bottom-6 -left-6 w-6 h-6 bg-plushe-peach/60 rounded-full animate-float-delayed" />
      </div>
    </m.div>
  );

  const copy = (
    <m.div
      initial={{ opacity: 0, x: reversed ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className={reversed ? "order-2 lg:order-1" : ""}
    >
      <span
        className={`${t.accentText} text-sm font-semibold tracking-[0.25em] uppercase`}
      >
        {t.eyebrow}
      </span>
      <h2 className="font-display text-4xl sm:text-5xl font-bold text-deep-plum mt-2 mb-2">
        {product.name}
      </h2>
      <p className={`font-display text-xl italic ${t.accentText} mb-5`}>
        {product.tagline}
      </p>

      <p className="text-vellure-text-secondary text-lg leading-relaxed mb-4">
        {product.description}
      </p>
      <p className="text-vellure-text-secondary leading-relaxed mb-6">
        {product.positioning}
      </p>

      <p className="font-display text-3xl font-bold text-deep-plum mb-6">
        {formatPrice(product.price)}
      </p>

      <div className={`${t.cardBg} backdrop-blur-sm rounded-2xl p-6 mb-6`}>
        <h3 className="text-honey-gold text-sm font-semibold tracking-wider uppercase mb-3">
          What we can tell you
        </h3>
        <DetailRows product={product} />
        <p className="mt-4 text-xs text-white/55 leading-relaxed">
          Ingredients, directions and registration details are not published
          here yet. Ask us before ordering if you need them first, and speak to
          a pharmacist or doctor if you are pregnant, breastfeeding, taking
          medication or managing a health condition.
        </p>
      </div>

      <a
        href="#order"
        className={`inline-block w-full sm:w-auto text-center px-10 py-4 bg-gradient-to-r ${t.button} text-white font-bold rounded-full hover:shadow-xl transition-all duration-300 hover:scale-[1.03]`}
      >
        ORDER {product.name} &mdash; {formatPrice(product.price)}
      </a>

      <p className="mt-3 text-xs text-vellure-text-secondary/70 italic">
        Packaging shown is a concept rendering and may differ from the final
        product.
      </p>
    </m.div>
  );

  return (
    <div
      id={product.key === "plushe" ? "plushe" : "silkdrip"}
      className="relative scroll-mt-28"
    >
      <div className={`absolute inset-0 ${t.panelBg}`} />
      <div
        className={`absolute top-0 right-0 w-96 h-96 ${t.blobOne} rounded-full blur-3xl`}
      />
      <div
        className={`absolute bottom-0 left-0 w-72 h-72 ${t.blobTwo} rounded-full blur-3xl`}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {reversed ? (
            <>
              {copy}
              {visual}
            </>
          ) : (
            <>
              {visual}
              {copy}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const { plushe, silkDrip } = siteConfig.products;

  return (
    <section id="collection" className="relative overflow-hidden scroll-mt-28">
      <ProductPanel product={plushe} reversed={false} />
      <ProductPanel product={silkDrip} reversed />
    </section>
  );
}
