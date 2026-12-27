/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        background: "var(--background-body)",
        mist: "var(--mist)",
        line: "var(--line)",
        "text-primary": "var(--text-main)",
        "text-secondary": "var(--text-secondary)",
        "d-background": "var(--dark-background-body)",
        "d-mist": "var(--dark-mist)",
        "d-line": "var(--dark-line)",
        "d-text-primary": "var(--dark-text-main)",
        "d-text-secondary": "var(--dark-text-secondary)",
        "d-primary": "#6c9bff",
        primary: "#2f6feb",
        secondary: "#1f9d55",
        gray: colors.gray,
      },
      screens: {
        "max-w-lg": { max: "1023px" },
        "max-w-md": { max: "767px" },
        "max-w-sm": { max: "639px" },
      },
    },
    fontFamily: {
      serif: ["Merriweather", "Georgia", "serif"],
      sans: ["Inter", "system-ui", "sans-serif"],
      mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
