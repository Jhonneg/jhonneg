import type { Config } from "tailwindcss";

// Design tokens for the plum/amber retro-terminal theme. Values come from the
// previous daisyUI "coffee" theme and the site's body colours, so the palette
// is unchanged while the library itself is gone.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          950: "#120C12",
          900: "#1C131B",
          850: "#20161F",
          800: "#2A1E29",
          700: "#3B2A39",
          600: "#54404F",
        },
        amber: { DEFAULT: "#DB924B", soft: "#E9B07A" },
        gold: "#C59F60",
        sun: "#FFD25F",
        cream: "#F4E5CF",
        danger: "#FC9581",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        pixel: ["var(--font-pixel)", "var(--font-mono)", "monospace"],
      },
      fontSize: {
        mega: [
          "clamp(2.75rem, 9vw, 8.5rem)",
          { lineHeight: "0.9", letterSpacing: "-0.045em" },
        ],
        display: [
          "clamp(2.25rem, 6vw, 5rem)",
          { lineHeight: "0.95", letterSpacing: "-0.04em" },
        ],
        section: [
          "clamp(1.9rem, 4.5vw, 3.75rem)",
          { lineHeight: "1", letterSpacing: "-0.035em" },
        ],
        pixel: ["1.15rem", { lineHeight: "1.1" }],
      },
      maxWidth: {
        reading: "68ch",
      },
      animation: {
        "spin-slow": "spin 11s linear infinite",
        blink: "blink 1.1s steps(1) infinite",
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
      },
    },
  },
  plugins: [],
};
export default config;
