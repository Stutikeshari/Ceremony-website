"use client";

import { motion } from "framer-motion";
import { FloralDivider, HeartFloral } from "./Florals";

const couple = [
  {
    name: "Ananya Sharma",
    role: "The Bride-to-be",
    desc:
      "A lover of old books, golden-hour walks and saturday morning chai. Ananya brings warmth to every room she enters, and laughter to every story she tells.",
    initial: "A",
  },
  {
    name: "Aryan Mehta",
    role: "The Groom-to-be",
    desc:
      "An architect by profession and a dreamer by heart. Aryan finds poetry in small moments — long drives, quiet evenings, and Ananya's smile.",
    initial: "R",
  },
];

export default function Couple() {
  return (
    <section id="couple" className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-3">
            Get to know
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-dusty-rose-deep flourish-underline">
            The Soon-to-be-Weds
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {couple.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl p-8 md:p-10 shadow-soft flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-dusty-rose to-blush flex items-center justify-center shadow-gold mb-6">
                <span className="font-display text-4xl md:text-5xl text-cream">
                  {person.initial}
                </span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl text-dusty-rose-deep mb-1">
                {person.name}
              </h3>
              <p className="font-serif tracking-[0.25em] uppercase text-xs text-sage-dark mb-4">
                {person.role}
              </p>
              <p className="font-serif text-charcoal/75 leading-relaxed">{person.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center mt-16"
        >
          <HeartFloral className="w-16 h-16 mb-4" />
          <p className="font-display text-2xl md:text-3xl text-gold">
            &ldquo;In your eyes, I found my home.&rdquo;
          </p>
          <FloralDivider className="w-full max-w-md mt-8" />
        </motion.div>
      </div>
    </section>
  );
}
