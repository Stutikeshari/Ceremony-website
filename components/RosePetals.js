"use client";

import { useMemo } from "react";

const PETAL_COLORS = ["#D9A8A0", "#F4D4D4", "#C48A82", "#E4C988"];

function Petal({ style, color }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={style.size}
      height={style.size}
      className="petal animate-fall"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M16 2C20 6 28 10 28 18C28 25 22 30 16 30C10 30 4 25 4 18C4 10 12 6 16 2Z"
        fill={color}
        opacity="0.85"
      />
      <path
        d="M16 4C18 9 16 16 16 28"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="0.6"
        fill="none"
      />
    </svg>
  );
}

export default function RosePetals({ count = 18 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = 14 + Math.random() * 20;
      const left = Math.random() * 100;
      const duration = 10 + Math.random() * 14;
      const delay = Math.random() * -duration;
      const color = PETAL_COLORS[i % PETAL_COLORS.length];
      return {
        id: i,
        color,
        style: {
          left: `${left}vw`,
          size,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        },
      };
    });
  }, [count]);

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-40">
      {petals.map((p) => (
        <Petal key={p.id} style={p.style} color={p.color} />
      ))}
    </div>
  );
}
