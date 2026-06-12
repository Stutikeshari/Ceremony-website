// Watercolor-style floral SVG decorations used across the site.
// Hand-drawn with soft, layered organic shapes in the sage / blush / dusty-rose / gold palette.

export function FloralCorner({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      {/* eucalyptus stems */}
      <path d="M10 10 C 60 40, 90 70, 110 130" stroke="#9CAF88" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M10 10 C 40 50, 50 90, 70 150" stroke="#7D9471" strokeWidth="2" fill="none" opacity="0.6" />
      {/* eucalyptus leaves */}
      {[
        [30, 35, 18, 11, 30],
        [55, 60, 16, 10, 60],
        [40, 85, 20, 12, 100],
        [75, 100, 15, 9, 50],
        [20, 70, 14, 9, -10],
      ].map(([cx, cy, rx, ry, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="#A9BF95"
          opacity="0.55"
          transform={`rotate(${rot} ${cx} ${cy})`}
        />
      ))}
      {/* peach/blush flowers */}
      <g transform="translate(35,35)">
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-10"
            rx="9"
            ry="13"
            fill="#F4D4D4"
            opacity="0.9"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#E4C988" opacity="0.95" />
      </g>
      <g transform="translate(78,78) scale(0.7)">
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-10"
            rx="9"
            ry="13"
            fill="#D9A8A0"
            opacity="0.85"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#C9A24B" opacity="0.9" />
      </g>
      {/* small gold accents */}
      <circle cx="100" cy="20" r="3" fill="#C9A24B" opacity="0.7" />
      <circle cx="15" cy="95" r="2.5" fill="#C9A24B" opacity="0.6" />
    </svg>
  );
}

export function FloralDivider({ className = "" }) {
  return (
    <svg viewBox="0 0 400 60" className={className} aria-hidden="true">
      <path d="M10 30 C 100 10, 150 50, 200 30 C 250 10, 300 50, 390 30" stroke="#C9A24B" strokeWidth="1" fill="none" opacity="0.6" />
      <g transform="translate(200,30)">
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse key={i} cx="0" cy="-9" rx="7" ry="11" fill="#D9A8A0" opacity="0.85" transform={`rotate(${angle})`} />
        ))}
        <circle cx="0" cy="0" r="5" fill="#E4C988" />
      </g>
      <ellipse cx="120" cy="30" rx="10" ry="6" fill="#A9BF95" opacity="0.6" transform="rotate(30 120 30)" />
      <ellipse cx="280" cy="30" rx="10" ry="6" fill="#A9BF95" opacity="0.6" transform="rotate(-30 280 30)" />
    </svg>
  );
}

export function RingIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="38" r="18" fill="none" stroke="#C9A24B" strokeWidth="3" />
      <path d="M32 20 L24 8 L40 8 Z" fill="#E4C988" stroke="#C9A24B" strokeWidth="1.5" />
      <path d="M26 9 L32 20 L38 9" fill="none" stroke="#C9A24B" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

export function HeartFloral({ className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="translate(50,50)">
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = i * 45;
          return (
            <ellipse
              key={i}
              cx="0"
              cy="-14"
              rx="9"
              ry="15"
              fill={i % 2 === 0 ? "#D9A8A0" : "#F4D4D4"}
              opacity="0.85"
              transform={`rotate(${angle})`}
            />
          );
        })}
        <circle cx="0" cy="0" r="8" fill="#C9A24B" />
      </g>
    </svg>
  );
}
