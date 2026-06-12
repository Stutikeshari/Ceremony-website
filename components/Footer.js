"use client";

import { motion } from "framer-motion";
import { RingIcon } from "./Florals";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-blush/40 to-dusty-rose/30 py-16 text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6"
      >
        <RingIcon className="w-10 h-10 mx-auto mb-4" />
        <h3 className="font-display text-3xl md:text-4xl text-dusty-rose-deep mb-2">
          Ananya &amp; Aryan
        </h3>
        <p className="font-serif text-charcoal/70 italic mb-6">
          15th December 2026 · The Leela Palace, New Delhi
        </p>
        <p className="font-serif text-xs uppercase tracking-[0.3em] text-sage-dark">
          With love, the Sharma &amp; Mehta families
        </p>
      </motion.div>
    </footer>
  );
}

export function NavBar() {
  const links = [
    { href: "#home", label: "Home" },
    { href: "#couple", label: "Couple" },
    { href: "#countdown", label: "Countdown" },
    { href: "#gallery", label: "Gallery" },
    { href: "#family", label: "Family" },
    { href: "#venue", label: "Venue" },
    { href: "#rsvp", label: "RSVP" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="fixed top-0 inset-x-0 z-50 glass-deep border-b border-gold/20"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-between py-3 overflow-x-auto">
        <a href="#home" className="font-display text-2xl text-dusty-rose-deep whitespace-nowrap mr-4">
          A &amp; A
        </a>
        <div className="flex gap-4 md:gap-6 whitespace-nowrap">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-serif text-xs md:text-sm uppercase tracking-[0.2em] text-charcoal/70 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
