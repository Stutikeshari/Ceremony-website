/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF6EE",
        "cream-deep": "#F3EAD8",
        sage: "#9CAF88",
        "sage-deep": "#7D9471",
        "sage-dark": "#5C7256",
        blush: "#F4D4D4",
        "dusty-rose": "#D9A8A0",
        "dusty-rose-deep": "#C48A82",
        gold: "#C9A24B",
        "gold-light": "#E4C988",
        charcoal: "#4A4038",
      },
      fontFamily: {
        display: ["var(--font-great-vibes)", "cursive"],
        serif: ["var(--font-cormorant)", "serif"],
      },
      keyframes: {
        fall: {
          "0%": { transform: "translateY(-10vh) rotate(0deg) translateX(0px)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(110vh) rotate(360deg) translateX(40px)", opacity: "0.9" },
        },
        sway: {
          "0%, 100%": { transform: "translateX(0px)" },
          "50%": { transform: "translateX(30px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        fall: "fall linear infinite",
        sway: "sway ease-in-out infinite",
        shimmer: "shimmer 2.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      boxShadow: {
        soft: "0 8px 32px rgba(140, 120, 90, 0.12)",
        gold: "0 0 0 1px rgba(201,162,75,0.35), 0 8px 32px rgba(201,162,75,0.18)",
      },
    },
  },
  plugins: [],
};
