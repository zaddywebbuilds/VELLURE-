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
    <section className="relative py-6 md:py-8 overflow-hidden bg-gradient-to-br from-deep-plum via-berry-magenta/90 to-deep-plum">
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
            Nobody warned you it could change.
          </m.h2>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={2}
            className="text-white/70 text-xl md:text-2xl font-display italic"
          >
            And nobody gave you anywhere safe to say so.
          </m.p>
        </div>

        {/* Featured editorial image */}
        <m.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 rounded-3xl overflow-hidden shadow-2xl shadow-black/30 max-w-3xl mx-auto"
        >
          <img
            src={asset("/images/empathy-01-1280w.webp")}
            srcSet={srcSetFor("/images/empathy-01", [640, 1280])}
            sizes="(max-width: 767px) 100vw, 768px"
            alt=""
            loading="lazy"
            width={1280}
            height={720}
            className="w-full h-48 sm:h-60 md:h-72 object-cover object-top"
          />
        </m.div>

        <div className="space-y-4 text-left md:text-center max-w-4xl mx-auto">
          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={3}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            It starts small. The wince you turn into a smile. Lying there
            doing sums in your head, willing it to be over, performing a
            version of yourself so he does not ask what is wrong. Then you
            hold him after and say nothing, because what would you even say.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={4}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            Then it becomes a routine. You go to bed before him. You find one
            more thing to finish in the kitchen. Not because you stopped
            loving him, but because your body learned to expect discomfort and
            started getting ready for it before you even touched.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={5}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            And you have wanted to explain it. You have rehearsed it. But how
            do you raise that over dinner, or with the children in the next
            room, without it sounding like an accusation? So the words stay
            in your mouth, and the quiet grows comfortable, and it gets harder
            to say anything at all.
          </m.p>

          <m.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUp}
            custom={6}
            className="text-white/85 text-lg md:text-xl leading-relaxed"
          >
            And here is the part nobody sees. You are not cold. You still want
            to want it. You remember being the woman who reached for him
            without thinking, who did not have to prepare, and some nights you
            grieve her. You are not asking to be fixed. You want yourself back.
          </m.p>
        </div>

        {/* Three-image editorial strip */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-3 gap-3 md:gap-4 mt-6 max-w-4xl mx-auto"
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
              className="w-full h-24 sm:h-32 md:h-40 object-cover"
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
              className="w-full h-24 sm:h-32 md:h-40 object-cover"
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
              className="w-full h-24 sm:h-32 md:h-40 object-cover"
            />
          </div>
        </m.div>

        <m.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={fadeUp}
          custom={7}
          className="mt-6 text-xl md:text-2xl font-display font-semibold text-honey-gold leading-relaxed text-center max-w-4xl mx-auto"
        >
          &ldquo;Nothing about this makes you less of a woman. Bodies change.
          You are allowed to ask what your options are.&rdquo;
        </m.p>
      </div>
    </section>
  );
}
