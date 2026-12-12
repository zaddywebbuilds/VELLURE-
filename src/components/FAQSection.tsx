"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is Vellure?",
    a: "Vellure is a Nigerian intimate-wellness brand offering two oral syrup products: Plushé and Silk Drip. The brand is built around the idea that shopping for intimate wellness should feel as beautiful, private and confident as any other part of your personal care routine.",
  },
  {
    q: "What is Plushé?",
    a: "Plushé is an oral syrup in the Vellure collection. It comes in a small jar format and is designed with a soft, romantic pink aesthetic. Full product details, including ingredients and approved intended use, will be published before launch.",
  },
  {
    q: "What is Silk Drip?",
    a: "Silk Drip is an oral syrup in the Vellure collection. It comes in a small bottle (approximately 60 mL, subject to confirmation) and is designed with a bold purple aesthetic. Full product details will be published before launch.",
  },
  {
    q: "Are these oral products?",
    a: "Yes. Both Plushé and Silk Drip are oral syrups intended to be swallowed. Neither product is a topical lubricant or cream applied to the body.",
  },
  {
    q: "What ingredients are in each product?",
    a: "Full ingredient lists for both products are pending verification and will be published before launch. Vellure is committed to listing every ingredient clearly so you can make an informed decision.",
  },
  {
    q: "What is the difference between Plushé and Silk Drip?",
    a: "While both are oral syrups, each has a distinct product identity and intended purpose. The specific approved uses will be published once product details are verified. In the meantime, you can contact us on WhatsApp for the latest available information.",
  },
  {
    q: "How much should I take?",
    a: "Dosage directions for both products are pending verification and will be published before the products become available. Never exceed the recommended dosage once it is confirmed.",
  },
  {
    q: "Can I take Plushé and Silk Drip together?",
    a: "The compatibility of taking both products together has not yet been assessed. Until verified guidance is available, please do not assume they can safely be combined. Contact the Vellure team for the latest information.",
  },
  {
    q: "Can pregnant or breastfeeding women use these products?",
    a: "Suitability for pregnant or breastfeeding women has not been confirmed. If you are pregnant, breastfeeding, or planning to become pregnant, please consult your doctor before using any new supplement or oral product.",
  },
  {
    q: "Are there possible side effects or interactions?",
    a: "Information about possible side effects and interactions is pending. If you have any medical conditions or are taking medication, please consult your healthcare provider before use. If you experience any discomfort after taking a Vellure product, stop use immediately and seek medical advice.",
  },
  {
    q: "Are the products suitable for people taking medication?",
    a: "If you are taking any medication, please speak with your healthcare provider before using Plushé or Silk Drip. Interaction details are pending verification.",
  },
  {
    q: "Are the products registered with NAFDAC?",
    a: "NAFDAC registration details for both products are pending verification. Vellure will publish confirmed registration status before the products are made available.",
  },
  {
    q: "How long does delivery take?",
    a: "Delivery details, including coverage areas and estimated delivery times, will be confirmed before launch. Contact us on WhatsApp for the latest delivery information.",
  },
  {
    q: "Will the parcel be discreet?",
    a: "Vellure intends to deliver all orders in plain, unmarked packaging. Final packaging and delivery arrangements are subject to confirmation.",
  },
  {
    q: "Can I ask a question privately before buying?",
    a: "Absolutely. You can reach the Vellure team directly on WhatsApp at any time. We understand that some questions are personal, and we respond with care and discretion.",
  },
  {
    q: "What if I experience discomfort or an adverse reaction?",
    a: "Stop using the product immediately and consult a qualified healthcare professional. If you experience persistent vaginal dryness, painful intercourse, unusual discharge, or other symptoms, seek appropriate medical assessment. These products are not a substitute for professional medical care.",
  },
  {
    q: "What is your return or refund policy?",
    a: "Vellure’s refund and return policy will be published before launch. Contact us on WhatsApp if you have specific questions about a purchase.",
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
    <section id="faq" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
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

        <div className="bg-cream-ivory/50 rounded-3xl border border-electric-pink/10 px-6 md:px-10 divide-y divide-transparent">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
