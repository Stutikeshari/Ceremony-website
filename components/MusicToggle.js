"use client";

import { motion } from "framer-motion";
import { Music, Music2, Pause, Play } from "lucide-react";

export default function MusicToggle({ playing, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      aria-label={playing ? "Pause background music" : "Play background music"}
      aria-pressed={playing}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full glass-deep shadow-soft flex items-center justify-center text-gold border border-gold/30"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <motion.div
        animate={playing ? { rotate: 360 } : { rotate: 0 }}
        transition={playing ? { duration: 6, repeat: Infinity, ease: "linear" } : {}}
      >
        {playing ? <Music2 className="w-6 h-6" /> : <Music className="w-6 h-6" />}
      </motion.div>
      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cream border border-gold/40 flex items-center justify-center">
        {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
      </span>
    </motion.button>
  );
}
