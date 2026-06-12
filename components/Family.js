"use client";

import { motion } from "framer-motion";
import { FloralDivider, RingIcon } from "./Florals";

const families = [
  {
    side: "Bride's Family",
    members: [
      { name: "Mr. Rajesh Sharma", relation: "Father of the Bride" },
      { name: "Mrs. Kavita Sharma", relation: "Mother of the Bride" },
      { name: "Riya Sharma", relation: "Sister of the Bride" },
    ],
  },
  {
    side: "Groom's Family",
    members: [
      { name: "Mr. Vikram Mehta", relation: "Father of the Groom" },
      { name: "Mrs. Sunita Mehta", relation: "Mother of the Groom" },
      { name: "Rohan Mehta", relation: "Brother of the Groom" },
    ],
  },
];

export default function Family() {
  return (
    <section id="family" className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-3">
            With love and blessings
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-dusty-rose-deep flourish-underline">
            Our Families
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {families.map((fam, i) => (
            <motion.div
              key={fam.side}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 md:p-10 shadow-soft text-center"
            >
              <RingIcon className="w-10 h-10 mx-auto mb-4" />
              <h3 className="font-display text-3xl text-dusty-rose-deep mb-6">{fam.side}</h3>
              <div className="space-y-4">
                {fam.members.map((m) => (
                  <div key={m.name} className="border-b border-gold/20 pb-3 last:border-none last:pb-0">
                    <p className="font-serif text-lg text-charcoal">{m.name}</p>
                    <p className="font-serif text-xs uppercase tracking-[0.25em] text-sage-dark mt-1">
                      {m.relation}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <FloralDivider className="w-full max-w-md mx-auto mt-16" />
      </div>
    </section>
  );
}
