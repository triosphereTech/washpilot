/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2C4A8A",
          deep: "#1E3566",
          dark: "#16264A",
          mid: "#4266AD",
          soft: "#8FA6D4",
          tint: "#EEF2FB",
          wash: "#DDE5F7",
        },
        ink: "#0F1B33",
        slate: {
          body: "#5A6782",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1280px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bubble: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0" },
          "20%": { opacity: ".5" },
          "100%": { transform: "translateY(-120px) scale(1.25)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        rise: "rise .6s ease-out both",
        bubble: "bubble 9s linear infinite",
      },
    },
  },
  plugins: [
    // Large portrait tablets only (Surface Pro 10: 960px, iPad Pro 13: 1032px).
    // Excludes phones, iPad mini (768px / 1024px landscape) and laptops.
    // A variant rather than a `screens` entry, because a raw screen would
    // disable the max-[…] variants used elsewhere. The doubled `&&`
    // lets it override sm:/lg: utilities, which are emitted later.
    ({ addVariant }) =>
      addVariant(
        "tablet",
        "@media (min-width: 900px) and (max-width: 1100px) and (orientation: portrait) { && }"
      ),
  ],
};
