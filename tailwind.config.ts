import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // MOBBIN EDITORIAL GALLERY-LIGHT PALETTE (exp/mobbin-ui)
      colors: {
        brand: {
          background: "#FFFFFF",   // Primary crisp gallery canvas
          surface: "#F8F9FA",      // Alternating section band surface
          border: "#E5E7EB",       // 1px hairline card border
          text: "#111111",         // Primary editorial ink
          muted: "#52525B",        // Secondary muted copy
          primary: "#2563EB",      // Crisp cobalt blue focal accent
          primaryTint: "#EFF6FF",  // Soft cobalt tint badge background
          secondary: "#1D4ED8",    // Deep cobalt secondary highlight
          accent: "#111111",       // High-contrast ink pill accent
        },
      },
      // DIFFUSED GALLERY ELEVATION SHADOWS
      boxShadow: {
        mobbin: "0 8px 30px rgba(0, 0, 0, 0.04)",
        "mobbin-hover": "0 14px 38px rgba(17, 17, 17, 0.08)",
      },
      // TYPOGRAPHY CONFIGURATION
      fontSize: {
        sm: "0.750rem",
        base: "1rem",
        xl: "1.333rem",
        "2xl": "1.777rem",
        "3xl": "2.369rem",
        "4xl": "3.158rem",
        "5xl": "4.210rem",
      },
      // FONT STACK ROUTING
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        bebas: ["var(--font-bebas)", "sans-serif"],
      },
      fontWeight: {
        normal: "400",
        bold: "700",
      },
    },
  },
  plugins: [],
};
export default config;
