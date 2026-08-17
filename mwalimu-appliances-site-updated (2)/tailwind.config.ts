import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1D33",
          50: "#EEF3F8",
          100: "#D6E2ED",
          200: "#AEC4DB",
          300: "#7B9DBD",
          400: "#4A7A9C",
          500: "#2C5578",
          600: "#1A3C5C",
          700: "#122C46",
          800: "#0B1D33",
          900: "#071324",
          950: "#040C18",
        },
        gold: {
          DEFAULT: "#F2A900",
          50: "#FFF8E6",
          100: "#FFEDB8",
          200: "#FFDE80",
          300: "#FFCC47",
          400: "#F9B914",
          500: "#F2A900",
          600: "#C98900",
          700: "#9C6A00",
          800: "#6F4B00",
          900: "#432D00",
        },
        steel: {
          DEFAULT: "#4A7A9C",
          light: "#7B9DBD",
          dark: "#2C5578",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-ibm-plex-sans)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(242,169,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(242,169,0,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(4, 12, 24, 0.37)",
        "glow-gold": "0 0 24px rgba(242, 169, 0, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "dial-sweep": {
          "0%": { transform: "rotate(-120deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        blink: "blink 2s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
