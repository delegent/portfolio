import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#050505",
        coal: "#0b0b0b",
        graphite: "#171717",
        line: "rgba(255,255,255,0.12)",
        ivory: "#f4f1eb",
        mint: "#8fffd2",
        steel: "#9ba1a6"
      },
      boxShadow: {
        glow: "0 0 70px rgba(143, 255, 210, 0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
