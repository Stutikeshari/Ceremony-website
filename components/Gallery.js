"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=900&auto=format&fit=crop", alt: "Couple holding hands at sunset" },
  { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=900&auto=format&fit=crop", alt: "Bride-to-be smiling in floral setting" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900&auto=format&fit=crop", alt: "Couple laughing together outdoors" },
  { src: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?q=80&w=900&auto=format&fit=crop", alt: "Close up of engagement ring" },
  { src: "https://images.unsplash.com/photo-1622673495574-ca7f9eef9082?q=80&w=900&auto=format&fit=crop", alt: "Wedding flowers arrangement" },
  { src: "https://images.unsplash.com/photo-1583939411023-9b3520fda773?q=80&w=900&auto=format&fit=crop", alt: "Couple walking together" },
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  const close = () => setActive(null);
  const next = () => setActive((a) => (a + 1) % photos.length);
  const prev = () => setActive((a) => (a - 1 + photos.length) % photos.length);

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-cream-deep overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="font-serif tracking-[0.35em] uppercase text-xs md:text-sm text-sage-dark mb-3">
            Moments we treasure
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-dusty-rose-deep flourish-underline">
            Our Story in Frames
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.src}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`relative overflow-hidden rounded-xl shadow-soft border border-gold/20 group ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto md:h-full" : "aspect-square"
              }`}
              aria-label={`Open photo: ${photo.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[90] bg-charcoal/80 backdrop-blur-md flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[active].src}
                alt={photos[active].alt}
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-gold"
              />
              <button
                onClick={close}
                aria-label="Close gallery"
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-cream text-charcoal flex items-center justify-center shadow-soft"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={prev}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream/90 text-charcoal flex items-center justify-center shadow-soft"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream/90 text-charcoal flex items-center justify-center shadow-soft"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
