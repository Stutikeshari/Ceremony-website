"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FloralCorner, RingIcon } from "./Florals";

export default function EnvelopeIntro({ onOpen }) {
  const [stage, setStage] = useState("closed"); // closed -> sealing -> flapOpen -> cardOut -> done

  const handleSealClick = () => {
    if (stage !== "closed") return;
    setStage("sealing");
    setTimeout(() => setStage("flapOpen"), 700);
    setTimeout(() => setStage("cardOut"), 1500);
    setTimeout(() => {
      setStage("done");
      onOpen?.();
    }, 2900);
  };

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-deep to-blush paper-grain" />

          {/* Corner florals */}
          <FloralCorner className="absolute top-0 left-0 w-32 h-32 md:w-56 md:h-56 opacity-90" />
          <FloralCorner className="absolute bottom-0 right-0 w-32 h-32 md:w-56 md:h-56 opacity-90" flip />

          {/* Title above envelope */}
          <motion.div
            className="absolute top-10 md:top-16 text-center px-4"
            animate={{ opacity: stage === "closed" ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-serif tracking-[0.3em] text-sage-dark text-xs md:text-sm uppercase mb-2">
              You are cordially invited
            </p>
            <h1 className="font-display text-4xl md:text-6xl text-dusty-rose-deep">
              Ananya &amp; Aryan
            </h1>
          </motion.div>

          {/* Envelope */}
          <div className="relative w-[80vw] max-w-md aspect-[3/2] md:max-w-lg">
            {/* Envelope body */}
            <div className="absolute inset-0 rounded-md bg-sage shadow-soft overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-sage to-sage-deep" />
              {/* envelope pocket lines */}
              <div className="absolute inset-0">
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-sage-deep/40 [clip-path:polygon(0%_100%,50%_25%,100%_100%)]" />
                <div className="absolute top-0 left-0 h-full w-1/2 bg-black/5 [clip-path:polygon(0%_0%,100%_50%,0%_100%)]" />
                <div className="absolute top-0 right-0 h-full w-1/2 bg-black/5 [clip-path:polygon(100%_0%,0%_50%,100%_100%)]" />
              </div>
            </div>

            {/* Card sliding out */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-[78%] aspect-[3/4.2] md:aspect-[3/3.8] bg-cream rounded-sm shadow-gold border border-gold/40 flex flex-col items-center justify-center text-center px-6 py-8 z-10"
              initial={{ y: 0, opacity: 0 }}
              animate={
                stage === "cardOut"
                  ? { y: "-92%", opacity: 1 }
                  : stage === "flapOpen"
                  ? { y: "-6%", opacity: 1 }
                  : { y: "6%", opacity: 0 }
              }
              transition={{ duration: stage === "cardOut" ? 1.3 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ bottom: "6%" }}
            >
              <RingIcon className="w-10 h-10 md:w-12 md:h-12 mb-3" />
              <p className="font-serif tracking-[0.25em] text-[10px] md:text-xs uppercase text-sage-dark mb-2">
                Ring Ceremony
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-dusty-rose-deep mb-2">
                Ananya &amp; Aryan
              </h2>
              <p className="font-serif text-sm md:text-base text-charcoal/70 italic">
                Two hearts, one promise
              </p>
              <div className="mt-4 text-[11px] md:text-xs font-serif text-sage-dark tracking-wider">
                15th December 2026 · Delhi
              </div>
            </motion.div>

            {/* Top flap (triangle) */}
            <motion.div
              className="absolute top-0 left-0 w-full h-1/2 envelope-flap z-20"
              style={{
                clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
              }}
              animate={{ rotateX: stage === "flapOpen" || stage === "cardOut" ? 180 : 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-sage-deep to-sage shadow-inner" />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent" />
            </motion.div>

            {/* Wax seal */}
            {(stage === "closed" || stage === "sealing") && (
              <motion.button
                onClick={handleSealClick}
                aria-label="Break the wax seal to open your invitation"
                className="wax-seal absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center z-30 cursor-pointer"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                animate={
                  stage === "sealing"
                    ? { scale: [1, 1.15, 0], rotate: [0, 8, -25], opacity: [1, 1, 0] }
                    : { scale: [1, 1.04, 1] }
                }
                transition={
                  stage === "sealing"
                    ? { duration: 0.7, ease: "easeInOut" }
                    : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <RingIcon className="w-8 h-8 md:w-10 md:h-10 opacity-90" />
              </motion.button>
            )}
          </div>

          {/* Helper text */}
          {stage === "closed" && (
            <motion.p
              className="absolute bottom-10 md:bottom-16 text-center font-serif text-sage-dark/80 text-sm md:text-base tracking-wide"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              tap the seal to open
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
