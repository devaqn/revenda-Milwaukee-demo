import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        background: "#0a0a0b",
        foreground: "#f5f5f4",
        card: "#141315",
        "card-hover": "#1a1a1d",
        border: "#242327",
        muted: {
          DEFAULT: "#1c1b1e",
          foreground: "#a1a0a6",
        },
        primary: {
          DEFAULT: "#c8102e",
          hover: "#e2142f",
          dark: "#7a0c1e",
          foreground: "#ffffff",
        },
        steel: "#2b2a2e",
      },
      fontFamily: {
        display: ["'Oswald'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(200,16,46,0.18), transparent 60%)",
        "grid-lines":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
