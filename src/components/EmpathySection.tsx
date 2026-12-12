"use client";

import { m } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15 },
  }),
};

export default function EmpathySection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-deep-plum via-berry-magenta/90 to-deep-plum">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={0}
            className="text-honey-gold text-sm font-semibold tracking-[0.25em] uppercase mb-6"
          >
            We Understand
          </m.p>

          <m.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={1}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
          >
            Some Things Are Harder to Talk About.
          </m.h2>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={2}
            className="text-white/70 text-xl md:text-2xl font-display italic"
          >
            Especially when they&apos;re personal.
          </m.p>
        </div>

        {/* Featured editorial image */}
        <m.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="mb-14 rounded-3xl overflow-hidden shadow-2xl shadow-black/30 max-w-3xl mx-auto"
        >
          <img
            src="/images/empathy-01-1280w.webp"
            srcSet="/images/empathy-01-640w.webp 640w, /images/empathy-01-1280w.webp 1280w"
            sizes="(max-width: 767px) 100vw, 768px"
            alt=""
            loading="lazy"
            width={1280}
            height={720}
            className="w-full h-64 sm:h-80 md:h-[420px] object-cover object-top"
          />
        </m.div>

        <div className="space-y-6 text-left md:text-center max-w-4xl mx-auto">
          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={3}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            Maybe you have had questions about your body but did not know who to
            ask. The kind of questions you would not bring up at the salon or
            type into a group chat. The kind you keep turning over quietly,
            hoping for a clear, honest answer.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={4}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            Maybe you have searched for something to help you feel more
            comfortable, only to find products making promises that sound too
            good to be true. No ingredient lists. No real explanations. Just
            bold claims and flashy packaging.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={5}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            Maybe you simply want to shop for yourself without announcing your
            private business to everyone. Without the awkward looks, the loud
            conversations at the counter, or the feeling that your personal
            choices are on display.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={6}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            You are not asking for miracles. You are asking for respect,
            privacy, and the kind of straightforward information that lets you
            make a decision with confidence.
          </m.p>
        </div>

        {/* Three-image editorial strip */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-3 gap-3 md:gap-4 mt-14 max-w-4xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/20">
            <img
              src="/images/empathy-05-1280w.webp"
              srcSet="/images/empathy-05-640w.webp 640w, /images/empathy-05-1280w.webp 1280w"
              sizes="(max-width: 767px) 50vw, 33vw"
              alt=""
              loading="lazy"
              width={640}
              height={360}
              className="w-full h-32 sm:h-40 md:h-52 object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/20">
            <img
              src="/images/empathy-07-1280w.webp"
              srcSet="/images/empathy-07-640w.webp 640w, /images/empathy-07-1280w.webp 1280w"
              sizes="(max-width: 767px) 50vw, 33vw"
              alt=""
              loading="lazy"
              width={640}
              height={360}
              className="w-full h-32 sm:h-40 md:h-52 object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/20">
            <img
              src="/images/empathy-09-1280w.webp"
              srcSet="/images/empathy-09-640w.webp 640w, /images/empathy-09-1280w.webp 1280w"
              sizes="(max-width: 767px) 50vw, 33vw"
              alt=""
              loading="lazy"
              width={640}
              height={360}
              className="w-full h-32 sm:h-40 md:h-52 object-cover"
            />
          </div>
        </m.div>

        <m.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={fadeUp}
          custom={7}
          className="mt-12 text-xl md:text-2xl font-display font-semibold text-honey-gold leading-relaxed text-center max-w-4xl mx-auto"
        >
          &ldquo;Whatever brought you here, your questions deserve respect. And
          your choices deserve clarity.&rdquo;
        </m.p>
      </div>
    </section>
  );
}
