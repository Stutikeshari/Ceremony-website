"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FloralCorner, RingIcon } from "./Florals";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const yBack = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-cream to-blush/40"
    >
      {/* Parallax background florals */}
      <motion.div style={{ y: yBack, scale }} className="absolute inset-0">
        <FloralCorner className="absolute -top-6 -left-6 w-48 h-48 md:w-80 md:h-80 opacity-80" />
        <FloralCorner className="absolute -bottom-10 -right-6 w-48 h-48 md:w-80 md:h-80 opacity-80" flip />
      </motion.div>

      {/* Floating particles */}
      <motion.div
        style={{ y: yFront }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold/30 blur-sm"
            style={{
              width: 8 + (i % 3) * 6,
              height: 8 + (i % 3) * 6,
              left: `${10 + i * 14}%`,
              top: `${15 + (i % 4) * 18}%`,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-3xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <RingIcon className="w-14 h-14 md:w-16 md:h-16" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-4"
        >
          The Ring Ceremony Of
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl text-dusty-rose-deep leading-tight"
        >
          Ananya
          <span className="block text-gold text-4xl md:text-5xl my-1 md:my-2 font-serif italic">
            &amp;
          </span>
          Aryan
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="ornament-line my-8"
        >
          <p className="font-serif text-base md:text-lg text-charcoal/80 px-2">
            15<sup>th</sup> December 2026 · The Leela Palace, Delhi
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="font-serif text-charcoal/70 text-base md:text-lg italic max-w-xl mx-auto"
        >
          With hearts full of joy and gratitude, our families warmly invite you
          to witness the exchange of rings and celebrate the promise of forever.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12"
        >
          <a
            href="#countdown"
            className="inline-block font-serif tracking-[0.2em] uppercase text-xs md:text-sm text-cream bg-gradient-to-r from-sage-deep to-sage px-8 py-4 rounded-full shadow-soft hover:shadow-gold transition-all duration-500 hover:-translate-y-0.5"
          >
            Begin the Celebration
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sage-dark/70 text-xs font-serif tracking-[0.3em] uppercase"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll
      </motion.div>
    </section>
  );
}
