"use client";

import { m } from "framer-motion";
import { asset, srcSetFor } from "@/lib/utils";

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
    <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-deep-plum via-berry-magenta/90 to-deep-plum">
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
            Some things are harder to say out loud.
          </m.h2>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={2}
            className="text-white/70 text-xl md:text-2xl font-display italic"
          >
            Especially when they are about your own body.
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
            src={asset("/images/empathy-01-1280w.webp")}
            srcSet={srcSetFor("/images/empathy-01", [640, 1280])}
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
            Maybe intimacy has started to feel uncomfortable, and dryness turns
            something that should be close into something you brace yourself
            for. Maybe you have caught yourself counting how long it will last
            instead of enjoying it.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={4}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            Maybe your body simply does not respond the way it used to, and no
            one warned you that this could happen. Not after childbirth, not
            with stress, not with the ordinary business of being tired for
            months at a time.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={5}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            Maybe you have wanted to explain it to your partner and could not
            find the opening. How do you start that conversation over dinner?
            So you say nothing, and the silence settles in and makes itself
            comfortable.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={6}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            And maybe you have gone looking for something that might help, only
            to meet product after product shouting big promises with nothing
            behind them. No straight answers. Just noise.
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
              src={asset("/images/empathy-05-1280w.webp")}
              srcSet={srcSetFor("/images/empathy-05", [640, 1280])}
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
              src={asset("/images/empathy-07-1280w.webp")}
              srcSet={srcSetFor("/images/empathy-07", [640, 1280])}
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
              src={asset("/images/empathy-09-1280w.webp")}
              srcSet={srcSetFor("/images/empathy-09", [640, 1280])}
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
          &ldquo;None of this makes you broken. It makes you a woman with a
          question nobody gave you a safe place to ask.&rdquo;
        </m.p>
      </div>
    </section>
  );
}
