"use client";

import { m } from "framer-motion";
import { asset, srcSetFor } from "@/lib/utils";

const cards = [
  {
    title: "You start avoiding it.",
    body: "When you expect it to hurt, you stop looking forward to it. An early night, a headache, a sudden interest in finishing the dishes. Not because you stopped wanting him, but because your body learned to brace itself.",
    gradient: "from-electric-pink to-berry-magenta",
    image: "empathy-06",
  },
  {
    title: "He reads it as rejection.",
    body: "He does not know about the discomfort because you have not found the words. All he sees is that you keep turning away. So he stops reaching out, and now there are two people in the bed feeling unwanted.",
    gradient: "from-orchid-purple to-silk-fuchsia",
    image: "empathy-08",
  },
  {
    title: "It wears you out.",
    body: "Managing something you cannot explain is tiring. You carry it to work, into the kitchen, into every quiet evening. And the longer it goes unspoken, the harder it becomes to raise at all.",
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
    <section className="relative py-12 md:py-16 bg-cream-ivory overflow-hidden">
      <div className="absolute top-10 right-10 w-64 h-64 bg-electric-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-orchid-purple/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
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
            The quiet distance nobody planned for.
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-vellure-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Discomfort rarely stays in the bedroom. It works its way into how
            you talk to each other, how often you reach out, and what each of
            you quietly assumes the other is thinking.
          </m.p>
        </div>

        {/* Two-image editorial strip */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-2 gap-3 md:gap-5 mb-14 max-w-3xl mx-auto"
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
              className="w-full h-40 sm:h-52 md:h-64 object-cover"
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
              className="w-full h-40 sm:h-52 md:h-64 object-cover"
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
                <div className="relative h-48 overflow-hidden">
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
