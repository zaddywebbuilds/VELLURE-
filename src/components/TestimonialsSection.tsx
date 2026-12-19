"use client";

import { siteConfig } from "@/lib/siteConfig";

export default function TestimonialsSection() {
  if (siteConfig.testimonials.length === 0) return null;

  return (
    <section className="relative py-6 md:py-8 bg-gradient-to-b from-plushe-blush/40 to-cream-ivory overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-5">
          <p className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-4">
            Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight">
            Real Women. Real Conversations.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-sm border border-electric-pink/10 relative"
            >
              <svg
                className="absolute top-6 right-6 w-8 h-8 text-honey-gold/30"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-vellure-text-secondary leading-relaxed mb-6 relative z-10">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                {t.photo ? (
                  <img
                    src={t.photo}
                    alt=""
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-pink to-orchid-purple flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-deep-plum font-semibold text-sm">{t.name}</p>
                  {t.location && (
                    <p className="text-vellure-text-secondary text-xs">{t.location}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
