"use client";

import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { asset, formatPrice, srcSetFor } from "@/lib/utils";
import { siteConfig } from "@/lib/siteConfig";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

export default function HeroSection() {
  // The poster ships in the HTML; the video is only fetched on a wide screen
  // with a connection that can spare it, so phones never pay for it.
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    const wideEnough = window.matchMedia("(min-width: 768px)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const net = (navigator as Navigator & { connection?: NetworkInfo })
      .connection;
    const slowNetwork =
      net?.saveData === true ||
      (net?.effectiveType ? /2g|3g/.test(net.effectiveType) : false);

    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional once-on-mount device check
    if (wideEnough && !reducedMotion && !slowNetwork) setPlayVideo(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-plum via-berry-magenta to-orchid-purple" />

      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-electric-pink/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 -right-32 w-96 h-96 bg-orchid-purple/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sunset-coral/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: "2s" }} />

      {/* Gold shimmer overlay */}
      <div className="absolute inset-0 shimmer pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-honey-gold text-sm md:text-base font-semibold tracking-[0.3em] uppercase mb-6"
            >
              VELLURE &bull; INTIMATE WELLNESS
            </m.p>

            <m.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-6"
            >
              You used to want it. Now you&apos;re{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-honey-gold via-sunset-coral to-electric-pink">
                counting the minutes.
              </span>
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-white/85 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              It is not that you stopped wanting him. Your body started
              bracing itself, and you have never found the words. So you
              pretend, and hope he cannot tell, and carry it alone.
            </m.p>

            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="text-white/70 text-base max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed"
            >
              Vellure makes two oral syrups you swallow: <strong className="text-white font-semibold">Plushé</strong>,
              for softness and closeness, and <strong className="text-white font-semibold">Silk Drip</strong>,
              for comfort and natural moisture. Both come in one set for {formatPrice(siteConfig.pricing.setPrice)}.
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#order"
                className="px-10 py-4 bg-gradient-to-r from-electric-pink to-sunset-coral text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-electric-pink/40 transition-all duration-300 hover:scale-105 text-center"
              >
                PLACE YOUR ORDER
              </a>
              <a
                href="#collection"
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold text-lg rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 text-center"
              >
                See both products
              </a>
            </m.div>

            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="text-white/50 text-sm text-center lg:text-left"
            >
              {siteConfig.delivery.packaging}
            </m.p>
          </div>

          {/* Right: Hero video */}
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute -inset-6 bg-gradient-to-br from-electric-pink/30 via-transparent to-orchid-purple/30 blur-3xl rounded-full" />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/15">
              {playVideo ? (
                <video
                  className="w-full h-auto aspect-video object-cover"
                  src={asset("/video/hero-loop.mp4")}
                  poster={asset("/video/hero-poster-1280w.webp")}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                />
              ) : (
                <img
                  src={asset("/video/hero-poster-1280w.webp")}
                  srcSet={srcSetFor("/video/hero-poster", [640, 1280])}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  alt=""
                  width={1280}
                  height={708}
                  fetchPriority="high"
                  className="w-full h-auto aspect-video object-cover"
                />
              )}
              {/* Tint to keep the video sitting inside the brand palette */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-plum/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-electric-pink/10 to-orchid-purple/10 pointer-events-none" />
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-3 -right-3 w-4 h-4 bg-honey-gold rounded-full animate-float opacity-70" />
            <div className="absolute -bottom-4 left-8 w-3 h-3 bg-sunset-coral rounded-full animate-float-delayed opacity-60" />
            <div className="absolute top-1/3 -left-3 w-2 h-2 bg-soft-lilac rounded-full animate-float opacity-50" />
          </m.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
          <m.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white/60 rounded-full"
          />
        </div>
      </m.div>
    </section>
  );
}
