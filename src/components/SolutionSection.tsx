"use client";

import { m } from "framer-motion";
import { asset } from "@/lib/utils";

const commitments = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Privacy",
    text: "Your personal wellness choices stay between you and Vellure. No unnecessary data collection. No public shopping experiences.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Product Transparency",
    text: "Clear ingredient lists, honest product descriptions, and straightforward answers about what each product is designed to do.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Thoughtful Support",
    text: "Have a question you would rather not ask in public? Reach out on WhatsApp. We respond like you are talking to someone who actually cares.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Beautiful Presentation",
    text: "Intimate wellness products deserve the same beauty and care as any part of your personal routine. Vellure is designed to look as good as it feels to shop.",
  },
];

export default function SolutionSection() {
  return (
    <section id="why-vellure" className="relative py-24 md:py-32 overflow-hidden">
      {/* Gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-ivory via-plushe-blush/30 to-cream-ivory" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-orchid-purple text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            The Solution
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            Meet Vellure.
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display text-xl md:text-2xl italic text-vellure-text-secondary max-w-2xl mx-auto"
          >
            &ldquo;A softer, more thoughtful way to explore intimate wellness.&rdquo;
          </m.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-5xl mx-auto mb-16">
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-xl shadow-orchid-purple/15 order-1 lg:order-none"
          >
            <img
              src={asset("/images/solution-warm-connection.webp")}
              alt=""
              loading="lazy"
              className="w-full h-64 sm:h-80 lg:h-[360px] object-cover"
            />
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-center lg:text-left"
          >
            <p className="text-vellure-text-secondary text-lg leading-relaxed mb-4">
              Vellure was created around a simple belief: intimate wellness
              deserves the same beauty, attention and care as every other part of
              your personal routine.
            </p>
            <p className="text-vellure-text-secondary text-lg leading-relaxed">
              No awkward shopping experience. No unnecessary embarrassment. Just
              an inviting space to explore, ask questions and discover products
              with confidence.
            </p>
          </m.div>
        </div>

        {/* Commitment cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commitments.map((item, i) => (
            <m.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group text-center p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-electric-pink/10 shadow-sm hover:shadow-lg hover:shadow-orchid-purple/10 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-electric-pink/10 to-orchid-purple/10 text-electric-pink mb-5 group-hover:scale-110 transition-transform duration-500">
                {item.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-deep-plum mb-3">
                {item.title}
              </h3>
              <p className="text-vellure-text-secondary text-sm leading-relaxed">
                {item.text}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
