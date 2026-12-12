"use client";

import { m } from "framer-motion";
import { asset, getWhatsAppUrl } from "@/lib/utils";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Private Questions Welcome",
    text: "Not sure about something? Send us a WhatsApp message. We respond thoughtfully, not with a script.",
    gradient: "from-electric-pink to-berry-magenta",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Thoughtful Presentation",
    text: "Vellure products are presented with the same care you would expect from a luxury beauty brand. Because that is what they are.",
    gradient: "from-sunset-coral to-honey-gold",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Clear Product Information",
    text: "Full ingredient lists, directions and safety notes. No mysterious formulas. No hidden details. Know exactly what you are buying.",
    gradient: "from-orchid-purple to-soft-lilac",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Discreet Delivery",
    text: "Your order arrives in plain, unmarked packaging. What you buy is your business, and we keep it that way.",
    gradient: "from-berry-magenta to-deep-plum",
    pending: true,
  },
];

export default function ExperienceSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-deep-plum via-berry-magenta/80 to-deep-plum">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,rgba(255,200,61,0.2),transparent_60%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-honey-gold text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            The Vellure Experience
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
          >
            Because Your Privacy Matters.
          </m.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <m.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-7 text-center hover:bg-white/15 transition-all duration-500"
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-500`}
              >
                {f.icon}
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-3">
                {f.title}
              </h3>

              <p className="text-white/70 text-sm leading-relaxed">
                {f.text}
              </p>

              {"pending" in f && f.pending && (
                <p className="mt-3 text-honey-gold/60 text-xs italic">
                  Subject to delivery confirmation
                </p>
              )}
            </m.div>
          ))}
        </div>

        {/* Support image */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 grid lg:grid-cols-[auto_1fr] gap-8 lg:gap-12 items-center max-w-3xl mx-auto"
        >
          <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto rounded-full overflow-hidden shadow-2xl shadow-black/30 border-4 border-white/10 shrink-0">
            <img
              src={asset("/images/support-private-chat.webp")}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              A real person, not a script.
            </h3>
            <p className="text-white/70 leading-relaxed">
              When you message Vellure, someone reads it properly and answers
              your actual question. No judgement, no pressure to buy, and
              nothing you say leaves the chat.
            </p>
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href={getWhatsAppUrl("Hi Vellure! I have a question about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fillRule="evenodd" clipRule="evenodd" />
            </svg>
            Chat With Us Privately
          </a>
        </m.div>
      </div>
    </section>
  );
}
