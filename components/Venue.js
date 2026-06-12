"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Shirt } from "lucide-react";
import { FloralDivider } from "./Florals";

export default function Venue() {
  return (
    <section id="venue" className="relative py-24 md:py-32 bg-gradient-to-b from-cream to-blush/40 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-3">
            Save the date
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-dusty-rose-deep flourish-underline">
            The Venue
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-2xl p-8 md:p-10 shadow-soft"
          >
            <h3 className="font-display text-3xl text-dusty-rose-deep mb-4">The Leela Palace</h3>
            <div className="space-y-5 font-serif text-charcoal/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <p>Diplomatic Enclave, Chanakyapuri, New Delhi, Delhi 110023</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <p>Tuesday, 15th December 2026 — Ceremony begins at 6:00 PM</p>
              </div>
              <div className="flex items-start gap-3">
                <Shirt className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <p>Dress Code — Pastel &amp; Gold elegance</p>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=The+Leela+Palace+New+Delhi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 font-serif tracking-[0.2em] uppercase text-xs md:text-sm text-cream bg-gradient-to-r from-dusty-rose-deep to-dusty-rose px-7 py-3.5 rounded-full shadow-soft hover:shadow-gold transition-all duration-500 hover:-translate-y-0.5"
            >
              Get Directions
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-2xl overflow-hidden shadow-gold border border-gold/30 aspect-[4/3]"
          >
            <iframe
              title="Map showing The Leela Palace, New Delhi"
              src="https://www.google.com/maps?q=The+Leela+Palace+New+Delhi&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        <FloralDivider className="w-full max-w-md mx-auto mt-16" />
      </div>
    </section>
  );
}
