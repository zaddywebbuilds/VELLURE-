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
    title: "Ordered discreetly",
    text: "You order from this page. Your parcel arrives in plain packaging with no product names printed on the outside.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "We say what we know",
    text: "Where a detail is not confirmed yet, we leave it out rather than fill the gap with something that sounds good. Ask us and we will tell you straight.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "A real person replies",
    text: "When you place an order, someone reads it and confirms your total and delivery personally. No bot, no script, no judgement.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "One clear price",
    text: "₦25,000 for the set, which contains both Plushé and Silk Drip. Delivery is quoted separately before you pay anything.",
  },
];

export default function SolutionSection() {
  return (
    <section id="why-vellure" className="relative py-6 md:py-8 overflow-hidden">
      {/* Gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-ivory via-plushe-blush/30 to-cream-ivory" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-5">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-orchid-purple text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            What You Actually Want
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            Now imagine not bracing.
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display text-xl md:text-2xl italic text-vellure-text-secondary max-w-2xl mx-auto"
          >
            &ldquo;Not performing. Not enduring. Reaching back, because you want to.&rdquo;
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
              className="w-full h-48 sm:h-60 lg:h-72 object-cover"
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
              An evening where you are not managing anything. Where you are
              not somewhere else in your head, counting. Where your body is
              not a thing you have to negotiate with before he can touch you,
              and afterwards you are not relieved, you are close to him.
            </p>
            <p className="text-vellure-text-secondary text-lg leading-relaxed">
              That is what Vellure is for. Two oral syrups, Plushé and Silk
              Drip, both swallowed, neither applied to your body. We will tell
              you plainly what each is offered for, what it costs, and what we
              have not confirmed yet. Then you decide.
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
