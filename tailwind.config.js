/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        "primary-deep": "#1D4ED8",
        secondary: "#8B5CF6",
        teal: "#14B8A6",
        "accent-cyan": "#22D3EE",
        "accent-pink": "#F472B6",
        "accent-lime": "#A3E635",
        "accent-amber": "#FBBF24",
        background: "#F7FAFC",
        surface: "#FFFFFF",
        "background-dark": "#0B1020",
        "surface-dark": "#111827",
        "text-primary": "#0F172A",
        "text-secondary": "#475569",
        "text-primary-dark": "#F8FAFC",
        "text-secondary-dark": "#CBD5E1",
        border: "#E2E8F0",
        "border-dark": "#1F2937",
        success: "#22C55E",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#38BDF8",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
      },
      spacing: {
        4: "4px",
        8: "8px",
        12: "12px",
        16: "16px",
        24: "24px",
        32: "32px",
      },
      fontFamily: {
        headline: ["Poppins", "System"],
        body: ["Inter", "System"],
        mono: ["Roboto Mono", "System"],
      },
    },
  },
  plugins: [],
};
