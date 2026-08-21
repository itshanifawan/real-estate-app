import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F5F1",
        surface: "#FFFFFF",
        ink: {
          900: "#12172B",
          800: "#1B2140",
          700: "#2A3159",
          400: "#6B7290",
          200: "#C7CADA",
        },
        signal: {
          green: "#1E8F5F",
          greenBg: "#E4F3EC",
          amber: "#D98E2A",
          amberBg: "#FBEEDC",
          red: "#C1443C",
          redBg: "#F8E7E5",
          blue: "#3D5A80",
          blueBg: "#E7ECF2",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E8C766",
          dark: "#8F7318",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        key: "6px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,23,43,0.06), 0 1px 0 rgba(18,23,43,0.04)",
        pop: "0 12px 24px -8px rgba(18,23,43,0.18)",
        gold: "0 8px 30px -6px rgba(201,162,39,0.45)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        kenburns: {
          "0%": { transform: "scale(1) translate(0,0)" },
          "100%": { transform: "scale(1.12) translate(-1%,-1%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-14px) translateX(6px)" },
        },
        floatSlower: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(12px) translateX(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        kenburns: "kenburns 16s ease-out both",
        floatSlow: "floatSlow 7s ease-in-out infinite",
        floatSlower: "floatSlower 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        bounceSlow: "bounceSlow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
