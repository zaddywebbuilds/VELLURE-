"use client";

import { m } from "framer-motion";
import { asset } from "@/lib/utils";

const steps = [
  {
    num: "01",
    title: "Fill the form",
    text: "Pick Plushé, Silk Drip or both, choose your quantity, and enter your name, phone, city and nearest bus stop.",
    gradient: "from-plushe-pink to-sunset-coral",
  },
  {
    num: "02",
    title: "Send on WhatsApp",
    text: "Tapping Place Order opens WhatsApp with your order already written out. Press send and it reaches us.",
    gradient: "from-electric-pink to-berry-magenta",
  },
  {
    num: "03",
    title: "We confirm",
    text: "We reply with your total and the delivery fee for your area. Nothing is final until you have agreed it.",
    gradient: "from-orchid-purple to-silk-fuchsia",
  },
];

export default function HowToOrderSection() {
  return (
    <section className="relative py-12 md:py-16 bg-cream-ivory overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            How It Works
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight"
          >
            Ordering takes two minutes.
          </m.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <m.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-electric-pink/30 to-transparent" />
              )}

              <div
                className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${step.gradient} shadow-lg mb-6`}
              >
                <span className="text-white font-display text-2xl font-bold">
                  {step.num}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-deep-plum mb-3">
                {step.title}
              </h3>
              <p className="text-vellure-text-secondary leading-relaxed max-w-xs mx-auto">
                {step.text}
              </p>
            </m.div>
          ))}
        </div>

        {/* Discreet packaging image */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-4xl mx-auto"
        >
          <div className="rounded-3xl overflow-hidden shadow-xl shadow-electric-pink/10">
            <img
              src={asset("/images/checkout-unboxing.webp")}
              alt=""
              loading="lazy"
              className="w-full h-56 sm:h-72 object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            <h3 className="font-display text-2xl font-bold text-deep-plum mb-3">
              Plain packaging, every time.
            </h3>
            <p className="text-vellure-text-secondary leading-relaxed">
              Your order is packed in plain, unmarked boxes with nothing on the
              outside to say what is inside. No branding, no product names, no
              awkward questions at the gate.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-vellure-text-secondary">
              <li>
                <strong className="text-deep-plum">Delivery:</strong> nationwide
                across Nigeria.
              </li>
              <li>
                <strong className="text-deep-plum">Delivery fee:</strong> quoted
                for your area on WhatsApp before you pay.
              </li>
              <li>
                <strong className="text-deep-plum">Confirmation:</strong> your
                order is only confirmed once we reply to your WhatsApp message.
              </li>
            </ul>
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-14 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#order"
            className="px-10 py-4 bg-gradient-to-r from-electric-pink to-berry-magenta text-white font-bold rounded-full hover:shadow-xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-105"
          >
            PLACE YOUR ORDER
          </a>
        </m.div>
      </div>
    </section>
  );
}
