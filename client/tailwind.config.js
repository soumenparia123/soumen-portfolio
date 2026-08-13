/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#05070D",
          soft: "#0A0E1A",
          raised: "#10152280",
        },
        ink: {
          DEFAULT: "#E8ECF6",
          muted: "#8992A9",
          faint: "#5B6478",
        },
        accent: {
          blue: "#5B8CFF",
          violet: "#B98CFF",
          teal: "#4CE0D2",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent 0%, #05070D 90%), linear-gradient(rgba(91,140,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(91,140,255,0.08) 1px, transparent 1px)",
        "glow-radial":
          "radial-gradient(circle at 50% 0%, rgba(91,140,255,0.16), transparent 60%)",
      },
      backgroundSize: {
        grid: "100% 100%, 48px 48px, 48px 48px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.45)",
        "glow-blue": "0 0 24px rgba(91,140,255,0.35)",
        "glow-violet": "0 0 24px rgba(185,140,255,0.35)",
        "glow-teal": "0 0 18px rgba(76,224,210,0.35)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0, 0 0, 0 0" },
          "100%": { backgroundPosition: "0 0, 48px 48px, 48px 48px" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "grid-pan": "grid-pan 6s linear infinite",
      },
    },
  },
  plugins: [],
};
