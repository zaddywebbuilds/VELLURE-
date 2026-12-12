"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { asset } from "@/lib/utils";

const faqs = [
  {
    q: "How do I order?",
    a: "Fill in the order form on this page. Choose Plushé, Silk Drip or both, set your quantity, and enter your name, phone number, city and nearest bus stop. Tapping Place Order opens WhatsApp with your order already written out. Send that message and we take it from there.",
  },
  {
    q: "How much does it cost?",
    a: "₦25,000 for the set, which contains both Plushé and Silk Drip. They are not sold separately. Delivery is charged on top and we confirm it for your area before you pay anything.",
  },
  {
    q: "When do I pay?",
    a: "Not at the point of filling the form. You send your order on WhatsApp, we reply with your total and the delivery fee, and payment is arranged after you have agreed it.",
  },
  {
    q: "What is the difference between Plushé and Silk Drip?",
    a: "Both are oral syrups you swallow. Vellure offers Plushé around softness and closeness with your partner, and Silk Drip around natural moisture and intimate comfort. That positioning comes from the brand, so choose the one that matches what you are looking for.",
  },
  {
    q: "Are these things I swallow or apply?",
    a: "You swallow them. Both Plushé and Silk Drip are oral syrups. Neither is a cream, a gel or a lubricant, and neither is applied to your body.",
  },
  {
    q: "What is in them, and how much do I take?",
    a: "We have not published the ingredient list or the dosage directions on this page yet, and we would rather leave them out than print something we cannot stand behind. If you want those details before you order, message us and ask. It is a fair question.",
  },
  {
    q: "Are they registered with NAFDAC?",
    a: "We have not published registration details on this page. Please ask us directly if this matters to your decision, and we will tell you exactly where things stand.",
  },
  {
    q: "Can I take both at the same time?",
    a: "Please do not assume so. They are sold as a pair for convenience, not as a combined course. Check with a pharmacist or doctor who knows your health before taking both.",
  },
  {
    q: "I am pregnant, breastfeeding or on medication. Is it safe?",
    a: "Speak to your doctor or pharmacist first. That applies to any new oral product, and we are not in a position to clear it for your situation.",
  },
  {
    q: "Will it fix dryness or discomfort?",
    a: "We are not going to tell you that. What a product is offered around and what it is proven to do are two different things, and we will not blur them to make a sale. If discomfort is persistent or painful, that deserves a proper medical assessment rather than a syrup.",
  },
  {
    q: "Where do you deliver?",
    a: "Nationwide across Nigeria. The fee depends on your location, which is why we ask for your city and nearest bus stop, and why we confirm the cost with you before anything is paid.",
  },
  {
    q: "Will my neighbours know what I ordered?",
    a: "No. Orders go out in plain, unmarked packaging with no product names printed on the outside.",
  },
  {
    q: "What if something feels wrong after taking it?",
    a: "Stop taking it and see a qualified healthcare professional. If you have persistent dryness, pain during sex or unusual discharge, please get that looked at properly. These products are not a substitute for medical care.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <m.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      className="border-b border-electric-pink/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 md:py-6 text-left group"
        aria-expanded={open}
      >
        <span className="font-display text-base md:text-lg font-semibold text-deep-plum pr-4 group-hover:text-electric-pink transition-colors">
          {faq.q}
        </span>
        <m.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-pink/10 flex items-center justify-center text-electric-pink"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </m.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 md:pb-6 text-vellure-text-secondary leading-relaxed pr-12">
              {faq.a}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="relative py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-orchid-purple text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Questions & Answers
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight"
          >
            Frequently Asked Questions
          </m.h2>
        </div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="mb-10 rounded-3xl overflow-hidden shadow-xl shadow-orchid-purple/10"
        >
          <img
            src={asset("/images/faq-reassurance.webp")}
            alt=""
            loading="lazy"
            width={752}
            height={416}
            className="w-full h-36 sm:h-44 object-cover object-top"
          />
        </m.div>

        <div className="bg-cream-ivory/50 rounded-3xl border border-electric-pink/10 px-6 md:px-10 divide-y divide-transparent">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
