"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { HeartFloral } from "./Florals";

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", guests: "1", attending: "yes", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  return (
    <section id="rsvp" className="relative py-24 md:py-32 bg-cream-deep overflow-hidden">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-3">
            We can&apos;t wait to celebrate with you
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-dusty-rose-deep flourish-underline">
            Reserve Your Seat
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-deep rounded-2xl p-8 md:p-12 shadow-soft border border-gold/20"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <HeartFloral className="w-16 h-16 mx-auto mb-4" />
              <h3 className="font-display text-3xl text-dusty-rose-deep mb-2">Thank You!</h3>
              <p className="font-serif text-charcoal/75">
                Your response has been noted with love. We look forward to celebrating
                this special moment with you.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-serif text-sm uppercase tracking-[0.2em] text-sage-dark mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-cream/70 border border-gold/30 rounded-lg px-4 py-3 font-serif text-charcoal placeholder:text-charcoal/40 focus:ring-2 focus:ring-gold/50 focus:outline-none transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="attending" className="block font-serif text-sm uppercase tracking-[0.2em] text-sage-dark mb-2">
                    Will you attend?
                  </label>
                  <select
                    id="attending"
                    name="attending"
                    value={form.attending}
                    onChange={handleChange}
                    className="w-full bg-cream/70 border border-gold/30 rounded-lg px-4 py-3 font-serif text-charcoal focus:ring-2 focus:ring-gold/50 focus:outline-none transition"
                  >
                    <option value="yes">Joyfully Yes</option>
                    <option value="no">Regretfully No</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="guests" className="block font-serif text-sm uppercase tracking-[0.2em] text-sage-dark mb-2">
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className="w-full bg-cream/70 border border-gold/30 rounded-lg px-4 py-3 font-serif text-charcoal focus:ring-2 focus:ring-gold/50 focus:outline-none transition"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-serif text-sm uppercase tracking-[0.2em] text-sage-dark mb-2">
                  A Message for the Couple
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share your wishes..."
                  className="w-full bg-cream/70 border border-gold/30 rounded-lg px-4 py-3 font-serif text-charcoal placeholder:text-charcoal/40 focus:ring-2 focus:ring-gold/50 focus:outline-none transition resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full font-serif tracking-[0.25em] uppercase text-sm text-cream bg-gradient-to-r from-sage-deep to-sage py-4 rounded-full shadow-soft hover:shadow-gold transition-all duration-500"
              >
                Send RSVP
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
