"use client";

import { m } from "framer-motion";
import { asset, srcSetFor } from "@/lib/utils";

const cards = [
  {
    title: "You start dodging it.",
    body: "You turn in early. You stay up late. You become very busy at exactly the wrong moment. You are not rejecting him, you are bracing against something you cannot explain, and you hate that you have become a woman who hides from her own husband.",
    gradient: "from-electric-pink to-berry-magenta",
    image: "empathy-06",
  },
  {
    title: "He hears it as no.",
    body: "He cannot see the discomfort. He only sees you turning away, again. So he stops asking, because being refused wears a man down too. Now you both lie there awake, wanting the same thing, and neither of you says a word.",
    gradient: "from-orchid-purple to-silk-fuchsia",
    image: "empathy-08",
  },
  {
    title: "You carry it everywhere.",
    body: "It follows you to work, into the kitchen, into every quiet evening. Carrying something you cannot name is exhausting, and every month it goes unsaid the conversation gets heavier, until starting it feels harder than living with it.",
    gradient: "from-sunset-coral to-honey-gold",
    image: "empathy-04",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.2 },
  }),
};

export default function AgitationSection() {
  return (
    <section className="relative py-6 md:py-8 bg-cream-ivory overflow-hidden">
      <div className="absolute top-10 right-10 w-64 h-64 bg-electric-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-orchid-purple/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-5">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            What It Costs
          </m.p>

          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-6"
          >
            The loneliest place is beside him.
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-vellure-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            This never stays in the bedroom. It gets into how you greet each
            other, who reaches first, how long the room stays quiet. And late
            at night the thought arrives that you cannot say to anyone: what
            if this is just how it is now. What if this is the rest of it.
          </m.p>
        </div>

        {/* Two-image editorial strip */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-2 gap-3 md:gap-5 mb-6 max-w-3xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src={asset("/images/empathy-02-1280w.webp")}
              srcSet={srcSetFor("/images/empathy-02", [640, 1280])}
              sizes="(max-width: 767px) 50vw, 33vw"
              alt=""
              loading="lazy"
              width={640}
              height={360}
              className="w-full h-32 sm:h-40 md:h-48 object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src={asset("/images/empathy-03-1280w.webp")}
              srcSet={srcSetFor("/images/empathy-03", [640, 1280])}
              sizes="(max-width: 767px) 50vw, 33vw"
              alt=""
              loading="lazy"
              width={640}
              height={360}
              className="w-full h-32 sm:h-40 md:h-48 object-cover"
            />
          </div>
        </m.div>

        {/* Three cards with images */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, i) => (
            <m.div
              key={card.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={cardVariants}
              custom={i}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-electric-pink/5 border border-electric-pink/10 h-full transition-all duration-500 hover:shadow-xl hover:shadow-electric-pink/10 hover:-translate-y-1">
                {/* Card image */}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={asset(`/images/${card.image}-1280w.webp`)}
                    srcSet={srcSetFor(`/images/${card.image}`, [640, 1280])}
                    sizes="(max-width: 767px) 100vw, 33vw"
                    alt=""
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient} opacity-20`} />
                </div>

                <div className="p-8 md:p-8">
                  <h3 className="font-display text-xl md:text-2xl font-bold text-deep-plum mb-4">
                    {card.title}
                  </h3>

                  <p className="text-vellure-text-secondary leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
