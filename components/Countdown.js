"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FloralDivider } from "./Florals";

const EVENT_DATE = new Date("2026-12-15T18:00:00+05:30");

function getTimeLeft() {
  const now = new Date();
  const diff = Math.max(0, EVENT_DATE.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Countdown() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const interval = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: time?.days },
    { label: "Hours", value: time?.hours },
    { label: "Minutes", value: time?.minutes },
    { label: "Seconds", value: time?.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative py-24 md:py-32 bg-gradient-to-b from-blush/40 via-cream-deep to-cream overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-3"
        >
          Counting down to forever
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl text-dusty-rose-deep mb-12 flourish-underline"
        >
          The Big Day Approaches
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-2xl mx-auto">
          {units.map((unit, i) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-deep rounded-2xl py-6 md:py-8 shadow-soft border border-gold/20"
            >
              <span className="block font-display text-4xl md:text-6xl text-gold tabular-nums">
                {time ? String(unit.value).padStart(2, "0") : "--"}
              </span>
              <span className="block font-serif tracking-[0.25em] uppercase text-xs md:text-sm text-sage-dark mt-2">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <FloralDivider className="w-full max-w-md mx-auto mt-16" />
      </div>
    </section>
  );
}
